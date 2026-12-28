import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useCreateFinancialRecordMutation, selectManualFinancialConcepts } from "../src/hooks/useFinancialRecordsApiQueries";
import { decimalNumberLiteral, manualRecordAmountInput, isManualRecordDate, isManualRecordCurrency } from "../src/lib/formatters";
import { FinancialRecordsApiService, type CreateFinancialRecordDto } from "../src/services/financialRecordsApiService";
import { useAuthStore } from "../src/store/useAuthStore";
import { useGloriaStore } from "../src/store/useGloriaStore";

const record: CreateFinancialRecordDto = {
  amount: 25.125, date: "2026-12-28", financialConceptId: "concept-a",
  availabilityAccountId: "account-a",
};
const token = "synthetic-test-token";
const endpoint = "/api/v1/finance/financial-record";

test("manual record uses currency-specific masking and rejects precision loss", () => {
  assert.deepEqual(manualRecordAmountInput("1.234,56", "R$"), { formatted: "1.234,56", amount: 1234.56 });
  assert.deepEqual(manualRecordAmountInput("1,234.56", "USD"), { formatted: "1,234.56", amount: 1234.56 });
  assert.deepEqual(manualRecordAmountInput("25,125", "g"), { formatted: "25,125", amount: 25.125 });
  assert.deepEqual(manualRecordAmountInput("0,00000001", "₿"), { formatted: "0,00000001", amount: 1e-8 });
  assert.equal(manualRecordAmountInput("900719925474099199", "USD").amount, null);
  assert.equal(manualRecordAmountInput("0", "USD").amount, null);
  assert.equal(manualRecordAmountInput("-1.00", "USD").amount, null);
  assert.deepEqual(manualRecordAmountInput("1,234.56", "$"), { formatted: "1,234.56", amount: 1234.56 });
  assert.equal(manualRecordAmountInput("1", "UNKNOWN").amount, null);
  assert.equal(isManualRecordCurrency("UNKNOWN"), false);
  assert.equal(decimalNumberLiteral(1e-8), "0.00000001");
  assert.equal(decimalNumberLiteral(1e21), "1000000000000000000000");
  assert.equal(decimalNumberLiteral(25.125), "25.125");
  assert.equal(isManualRecordDate("2024-02-29"), true);
  assert.equal(isManualRecordDate("2026-02-29"), false);
  assert.equal(isManualRecordDate("2026-12-28T00:00:00Z"), false);
});

test("manual record JSON and multipart send only the backend contract, without precision loss", async () => {
  const previousToken = useAuthStore.getState().token;
  const originalFetch = globalThis.fetch;
  const requests: Request[] = [];
  try {
    useAuthStore.setState({ token });
    globalThis.fetch = (async (url, init) => {
      const request = new Request(new URL(String(url), "http://127.0.0.1"), init);
      assert.equal(new URL(request.url).pathname, endpoint);
      assert.equal(request.headers.get("Authorization"), "Bearer " + token);
      assert.equal(request.method, "POST");
      requests.push(request);
      return Response.json({ message: "Created" }, { status: 201 });
    }) as typeof fetch;
    const injected = { ...record, churchId: "other", createdBy: "fake", source: "AUTO",
      status: "VOID", bankingOperation: {}, voucher: "data", financialRecordId: "injected" };
    await FinancialRecordsApiService.createRecord(injected);
    assert.equal(requests[0].headers.get("content-type"), "application/json");
    assert.deepEqual(await requests[0].json(), record);
    const file = new File(["synthetic content"], "receipt.pdf", { type: "application/pdf" });
    await FinancialRecordsApiService.createRecord({ ...injected, amount: 1e-8, file,
      costCenterId: "center-a", description: "synthetic" });
    assert.match(requests[1].headers.get("content-type") ?? "", /^multipart\/form-data; boundary=/);
    const multipart = await requests[1].formData();
    assert.deepEqual([...multipart.keys()].sort(), ["amount", "availabilityAccountId", "costCenterId", "date", "description", "file", "financialConceptId"]);
    assert.equal(multipart.get("amount"), "0.00000001");
    assert.equal(multipart.get("date"), record.date);
    assert.equal(multipart.get("financialConceptId"), record.financialConceptId);
    assert.equal(multipart.get("availabilityAccountId"), record.availabilityAccountId);
    assert.equal(multipart.get("costCenterId"), "center-a");
    assert.equal(multipart.get("description"), "synthetic");
    const sentFile = multipart.get("file");
    assert.ok(sentFile instanceof File);
    assert.equal(sentFile.name, "receipt.pdf");
    assert.equal(await sentFile.text(), "synthetic content");
    await FinancialRecordsApiService.createRecord({ ...record, file });
    assert.equal((await requests[2].formData()).get("amount"), "25.125");
    await assert.rejects(FinancialRecordsApiService.createRecord({ ...record, date: "2026-02-30" }), /INVALID_MANUAL_RECORD/);
    await assert.rejects(FinancialRecordsApiService.createRecord({ ...record, financialConceptId: " padded" }), /INVALID_MANUAL_RECORD/);
    assert.equal(requests.length, 3);
  } finally {
    globalThis.fetch = originalFetch;
    useAuthStore.setState({ token: previousToken });
  }
});

test("missing authentication and API rejection do not mutate local accounting; only confirmed response invalidates queries", async () => {
  const originalFetch = globalThis.fetch;
  const previousToken = useAuthStore.getState().token;
  const initialRecords = useGloriaStore.getState().records;
  const initialAccounts = useGloriaStore.getState().accounts;
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  const key = ["financialRecords", "synthetic"];
  queryClient.setQueryData(key, []);
  let mutateAsync: ReturnType<typeof useCreateFinancialRecordMutation>["mutateAsync"];
  function Probe() {
    mutateAsync = useCreateFinancialRecordMutation().mutateAsync;
    return null;
  }
  renderToString(createElement(QueryClientProvider, { client: queryClient }, createElement(Probe)));
  let requests = 0;
  let status = 422;
  try {
    globalThis.fetch = (async () => {
      requests++;
      return Response.json({ message: status === 422 ? "Rejected" : "Created" }, { status });
    }) as typeof fetch;
    useAuthStore.setState({ token: null });
    await assert.rejects(mutateAsync!(record), /AUTH_REQUIRED/);
    assert.equal(requests, 0);
    assert.equal(queryClient.getQueryState(key)?.isInvalidated, false);
    useAuthStore.setState({ token });
    await assert.rejects(mutateAsync!(record), /Rejected/);
    assert.equal(requests, 1);
    assert.equal(queryClient.getQueryState(key)?.isInvalidated, false);
    assert.strictEqual(useGloriaStore.getState().records, initialRecords);
    assert.strictEqual(useGloriaStore.getState().accounts, initialAccounts);
    status = 201;
    assert.deepEqual(await mutateAsync!(record), { message: "Created" });
    assert.equal(requests, 2);
    assert.equal(queryClient.getQueryState(key)?.isInvalidated, true);
    assert.strictEqual(useGloriaStore.getState().records, initialRecords);
    assert.strictEqual(useGloriaStore.getState().accounts, initialAccounts);
  } finally {
    globalThis.fetch = originalFetch;
    useAuthStore.setState({ token: previousToken });
    queryClient.clear();
  }
});

test("manual concept catalog requires authenticated owner, active exact ID and type", () => {
  const own = { financialConceptId: "valid", churchId: "church-a", name: "Own", type: "INCOME", active: true };
  const fixtures = [own,
    { ...own, financialConceptId: "foreign", churchId: "church-b" },
    { ...own, financialConceptId: "inactive", active: false },
    { ...own, financialConceptId: "unknown-status", active: undefined },
    { ...own, financialConceptId: undefined, id: "not-canonical" },
    { ...own, financialConceptId: "unknown-type", type: "not-a-type" },
    { ...own, financialConceptId: "purchase", type: "PURCHASE" },
  ];
  assert.deepEqual(selectManualFinancialConcepts(fixtures, "church-a"),
    [{ id: "valid", name: "Own", type: "INCOME", description: undefined }]);
  assert.deepEqual(selectManualFinancialConcepts(fixtures, ""), []);
});
