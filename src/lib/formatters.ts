/**
 * Currency & Formatting Utilities for Gloria Finance ERP
 *
 * Ported directly from Gloria Finance Mobile/Web (gloria_finance_front: currency_formatter.dart)
 * Matches CurrencyType enum, CurrencyFormatter class, MoneyInput, and precision rules.
 */

export enum CurrencyType {
  REAL = "REAL",
  BOLIVAR = "BOLIVAR",
  DOLLAR = "DOLLAR",
  SONIC = "SONIC",
  BITCOIN = "BITCOIN",
  USDT = "USDT",
  ORO = "ORO",
}

export function getCurrencyTypeApiValue(type: CurrencyType): string {
  switch (type) {
    case CurrencyType.REAL:
      return "R$";
    case CurrencyType.DOLLAR:
      return "$";
    case CurrencyType.SONIC:
      return "S";
    case CurrencyType.BITCOIN:
      return "₿";
    case CurrencyType.USDT:
      return "USDT";
    case CurrencyType.BOLIVAR:
      return "Bs";
    case CurrencyType.ORO:
      return "g";
    default:
      return "$";
  }
}

/**
 * Safely decodes a JWT string and returns its JSON payload without signature verification.
 */
export function parseJwtPayload<T = Record<string, any>>(token?: string | null): T | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length < 2) return null;
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const jsonStr = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonStr) as T;
  } catch {
    return null;
  }
}

/**
 * Resolves any currency code or symbol (e.g. "BRL", "R$", "USD", "$", "EUR", "€", "Bs", "VES", "CLP")
 * strictly to its standard visual currency symbol (e.g. "R$", "$", "€", "Bs").
 */
export function resolveCurrencySymbol(val?: string | null): string {
  if (!val || typeof val !== "string") return "R$";
  const clean = val.trim();
  const upper = clean.toUpperCase();

  if (clean === "R$" || upper === "BRL") return "R$";
  if (clean === "$" || upper === "USD" || upper === "CLP" || upper === "COP" || upper === "MXN") return "$";
  if (clean === "US$" || upper === "US$") return "US$";
  if (clean === "€" || upper === "EUR") return "€";
  if (clean === "Bs" || upper === "VES" || upper === "BOB" || upper === "BOLIVAR") return "Bs";
  if (clean === "₿" || upper === "BTC" || upper === "BITCOIN") return "₿";
  if (upper === "USDT") return "USDT";
  if (clean === "S" || upper === "SONIC") return "S";
  if (clean === "g" || upper === "ORO") return "g";

  return clean;
}

/**
 * Checks if two currency identifiers represent the same currency (e.g. "R$" matches "BRL" or "R$", "$" matches "USD" or "$").
 */
export function isSameCurrency(symbolA?: string | null, symbolB?: string | null): boolean {
  if (!symbolA || !symbolB) return false;
  const normA = resolveCurrencySymbol(symbolA);
  const normB = resolveCurrencySymbol(symbolB);
  return normA.toLowerCase() === normB.toLowerCase();
}

export function getCurrencyTypeFriendlyName(type: CurrencyType): string {
  switch (type) {
    case CurrencyType.REAL:
      return "Real";
    case CurrencyType.DOLLAR:
      return "Dólar";
    case CurrencyType.SONIC:
      return "Sonic";
    case CurrencyType.BITCOIN:
      return "Bitcoin";
    case CurrencyType.USDT:
      return "Tether";
    case CurrencyType.BOLIVAR:
      return "Bolívar";
    case CurrencyType.ORO:
      return "Gramos";
    default:
      return type;
  }
}

export class CurrencyFormatter {
  private static _currentLanguageCode = "pt";

  static updateLocale(locale: string | { languageCode: string }) {
    if (typeof locale === "string") {
      this._currentLanguageCode = locale.toLowerCase().startsWith("es")
        ? "es"
        : locale.toLowerCase().startsWith("en")
          ? "en"
          : "pt";
    } else if (locale && typeof locale.languageCode === "string") {
      this._currentLanguageCode = locale.languageCode
        .toLowerCase()
        .startsWith("es")
        ? "es"
        : locale.languageCode.toLowerCase().startsWith("en")
          ? "en"
          : "pt";
    }
  }

  static readonly fiatCurrencySymbols: string[] = [
    "R$",
    "Bs",
    "$",
    "USDT",
    "BRL",
    "USD",
  ];

  static isFiatCurrency(symbol: string): boolean {
    if (!symbol) return true;
    return this.fiatCurrencySymbols.includes(symbol);
  }

  /**
   * Format currency matching Gloria Finance Dart: CurrencyFormatter.formatCurrency
   * - Fiat: $finalSymbol 1.234,56
   * - ORO: 1.234,567 g
   * - Crypto: 1.234,56789012 $finalSymbol
   */
  static formatCurrency(amount: number, symbol?: string): string {
    const finalSymbol =
      symbol ??
      (this._currentLanguageCode === "es"
        ? getCurrencyTypeApiValue(CurrencyType.BOLIVAR)
        : getCurrencyTypeApiValue(CurrencyType.REAL));

    if (isNaN(amount) || amount === null || amount === undefined) {
      amount = 0;
    }

    if (this.isFiatCurrency(finalSymbol)) {
      const fixed = amount.toFixed(2);
      const [intPart, decPart] = fixed.split(".");
      const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      return `${finalSymbol} ${formattedInt},${decPart}`;
    }

    if (finalSymbol === getCurrencyTypeApiValue(CurrencyType.ORO)) {
      const fixed = amount.toFixed(3);
      const [intPart, decPart] = fixed.split(".");
      const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      return `${formattedInt},${decPart} ${finalSymbol}`;
    }

    // Crypto
    const fixed = amount.toFixed(8);
    const [intPart, decPart] = fixed.split(".");
    const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return `${formattedInt},${decPart} ${finalSymbol}`;
  }

  /**
   * Input Formatter matching Dart getInputFormatters:
   * - Fiat: MoneyInput (mantissa 2, pt_BR style with . thousands and , decimals)
   * - Gold (g): mantissa 3, . thousands and , decimals
   * - Crypto: CurrencyInputFormatter (mantissa 8, . thousands and , decimals)
   */
  static formatInput(digitsOnly: string, symbol: string = "R$"): string {
    const digits = digitsOnly.replace(/\D/g, "");
    if (!digits) return "";
    const cleanSym = symbol || "R$";

    if (this.isFiatCurrency(cleanSym)) {
      // Define separadores según la divisa
      // USD usa miles con coma y decimal con punto; BRL y VES al revés
      const isUsd =
        cleanSym === "$" || cleanSym === "USD" || cleanSym === "USDT";
      const thousandsSeparator = isUsd ? "," : ".";
      const decimalSeparator = isUsd ? "." : ",";

      // Manejo de decimales fijos (2 dígitos) sin perder precisión numérica
      const paddedDigits = digits.padStart(3, "0");
      const intPartRaw = paddedDigits.slice(0, -2);
      const decPart = paddedDigits.slice(-2);

      // Remueve ceros iniciales pero mantiene al menos '0'
      const intPart = BigInt(intPartRaw).toString();

      // Aplica el separador de miles
      const regexThousands = /\B(?=(\d{3})+(?!\d))/g;
      const formattedInt = intPart.replace(regexThousands, thousandsSeparator);

      return `${formattedInt}${decimalSeparator}${decPart}`;
    }

    if (cleanSym === "g") {
      const num = parseInt(digits, 10);
      const val = (num / 1000).toFixed(3);
      const [intPart, decPart] = val.split(".");
      const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      return `${formattedInt},${decPart}`;
    }

    // Crypto: 8 decimals
    const num = parseInt(digits, 10);
    const val = (num / 100000000).toFixed(8);
    const [intPart, decPart] = val.split(".");
    const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return `${formattedInt},${decPart}`;
  }

  /**
   * Returns the zero placeholder string for an amount input based on currency symbol.
   * Matches mantissa of CurrencyFormatter / MoneyInput:
   * - Fiat USD ($, USD, USDT): "0.00"
   * - Fiat BRL/VES (R$, Bs): "0,00"
   * - Gold (g): "0,000"
   * - Crypto: "0,00000000"
   */
  static getPlaceholder(symbol: string = "R$"): string {
    const cleanSym = symbol || "R$";
    if (this.isFiatCurrency(cleanSym)) {
      const isUsd =
        cleanSym === "$" || cleanSym === "USD" || cleanSym === "USDT";
      return isUsd ? "0.00" : "0,00";
    }
    if (cleanSym === getCurrencyTypeApiValue(CurrencyType.ORO) || cleanSym === "g") {
      return "0,000";
    }
    return "0,00000000";
  }

  /**
   * Cleans formatted currency input string to float matching cleanCurrency in Flutter
   * Accurately parses both fiat (PT-BR comma / USD dot) and raw masked inputs.
   */
  static cleanCurrency(value: string | number, symbol?: string): number {
    if (typeof value === "number") return isNaN(value) ? 0 : value;
    if (!value) return 0;

    const str = String(value).trim();
    if (!str) return 0;

    const cleanSym = symbol || "R$";
    const isUsd = cleanSym === "$" || cleanSym === "USD" || cleanSym === "USDT";

    if (isUsd) {
      const cleaned = str.replace(/,/g, "").replace(/[^\d.-]/g, "");
      const parsed = parseFloat(cleaned);
      return isNaN(parsed) ? 0 : parsed;
    }

    // Standard PT-BR / Spanish: '.' is thousands separator, ',' is decimal separator
    if (str.includes(",") && str.includes(".")) {
      const cleaned = str.replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, "");
      const parsed = parseFloat(cleaned);
      return isNaN(parsed) ? 0 : parsed;
    }

    if (str.includes(",")) {
      const cleaned = str.replace(",", ".").replace(/[^\d.-]/g, "");
      const parsed = parseFloat(cleaned);
      return isNaN(parsed) ? 0 : parsed;
    }

    // If only dot is present
    const dotIndex = str.lastIndexOf(".");
    if (dotIndex !== -1 && str.length - dotIndex - 1 <= 3) {
      const cleaned = str.replace(/[^\d.-]/g, "");
      const parsed = parseFloat(cleaned);
      return isNaN(parsed) ? 0 : parsed;
    }

    const digitsOnly = str.replace(/\D/g, "");
    if (!digitsOnly) return 0;
    const parsed = parseInt(digitsOnly, 10) / 100;
    return isNaN(parsed) ? 0 : parsed;
  }
}

// Number's shortest round-trippable decimal, without exponent notation.
export function decimalNumberLiteral(value: number): string {
  if (!Number.isFinite(value) || value <= 0) throw new Error("INVALID_AMOUNT");
  const [mantissa, exponent] = String(value).split("e");
  if (exponent === undefined) return mantissa;
  const [whole, fraction = ""] = mantissa.split(".");
  const digits = whole + fraction;
  const position = whole.length + Number(exponent);
  if (position <= 0) return "0." + "0".repeat(-position) + digits;
  if (position >= digits.length) return digits + "0".repeat(position - digits.length);
  return digits.slice(0, position) + "." + digits.slice(position);
}

// Only the known API currency symbols and existing explicit fiat aliases.
export function isManualRecordCurrency(symbol: unknown): symbol is string {
  return typeof symbol === "string" &&
    (CurrencyFormatter.fiatCurrencySymbols.includes(symbol) || ["g", "S", "₿"].includes(symbol));
}

export function manualRecordAmountInput(value: string, symbol: string): {
  formatted: string;
  amount: number | null;
} {
  if (!isManualRecordCurrency(symbol) || /[^\d.,]/.test(value)) return { formatted: value, amount: null };
  const digits = value.replace(/\D/g, "");
  if (!digits) return { formatted: "", amount: null };
  const scale = CurrencyFormatter.getPlaceholder(symbol).split(/[.,]/)[1].length;
  const padded = digits.padStart(scale + 1, "0");
  const whole = padded.slice(0, -scale).replace(/^0+(?=\d)/, "");
  const fraction = padded.slice(-scale).replace(/0+$/, "");
  const exact = whole + (fraction ? "." + fraction : "");
  // Reject precision loss before displaying a rounded mask.
  const amount = Number(exact);
  if (!Number.isFinite(amount) || amount <= 0 || decimalNumberLiteral(amount) !== exact) {
    return { formatted: value, amount: null };
  }
  const formatted = CurrencyFormatter.formatInput(digits, symbol);
  return CurrencyFormatter.cleanCurrency(formatted, symbol) === amount
    ? { formatted, amount }
    : { formatted: value, amount: null };
}

export function isManualRecordDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000")) return false;
  const date = new Date(value + "T00:00:00.000Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// Backward-compatible exports
export const FIAT_CURRENCY_SYMBOLS = CurrencyFormatter.fiatCurrencySymbols;

export function isFiatCurrency(symbol: string): boolean {
  return CurrencyFormatter.isFiatCurrency(symbol);
}

export function getCurrencyPlaceholder(symbol: string = "R$"): string {
  return CurrencyFormatter.getPlaceholder(symbol);
}

export function formatCurrencyBySymbol(
  amount: number,
  symbol: string = "R$",
): string {
  return CurrencyFormatter.formatCurrency(amount, symbol);
}

export function cleanCurrency(value: string | number, symbol?: string): number {
  return CurrencyFormatter.cleanCurrency(value, symbol);
}

export function formatAmountInputMask(
  digitsOnly: string,
  symbol: string = "R$",
): string {
  return CurrencyFormatter.formatInput(digitsOnly, symbol);
}

export function formatCurrency(
  amount: number,
  currencyOrSymbol: string = "$",
  locale?: string,
): string {
  if (locale) {
    CurrencyFormatter.updateLocale(locale);
  }
  return CurrencyFormatter.formatCurrency(amount, currencyOrSymbol);
}

export function getCurrencySymbol(currencyOrSymbol?: string): string {
  if (!currencyOrSymbol) return "$";
  switch (currencyOrSymbol.toUpperCase()) {
    case "BRL":
    case "R$":
      return "R$";
    case "USD":
      return "US$";
    case "EUR":
      return "€";
    case "CLP":
    case "$":
      return "$";
    case "PEN":
    case "S/":
      return "S/";
    case "COP":
      return "COL$";
    default:
      return currencyOrSymbol;
  }
}

export function getLocaleForSymbol(currencyOrSymbol?: string): string {
  if (!currencyOrSymbol) return "es-CL";
  switch (currencyOrSymbol.toUpperCase()) {
    case "BRL":
    case "R$":
      return "pt-BR";
    case "USD":
      return "en-US";
    case "EUR":
      return "es-ES";
    case "CLP":
      return "es-CL";
    case "PEN":
      return "es-PE";
    case "COP":
      return "es-CO";
    default:
      return "es-CL";
  }
}

/** Format the account movement date from the canonical backend UTC ISO timestamp. */
export function formatAccountLastUpdate(
  value: string | null,
  locale: string
): string | null {
  if (typeof value !== "string") return null;
  const date = new Date(value);
  if (!Number.isFinite(date.getTime()) || date.toISOString() !== value) {
    return null;
  }
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(date);
}

export function formatDateDDMMYYYY(dateStr?: string | null): string {
  if (!dateStr) return "—";
  const str = String(dateStr).trim();
  // If string starts with YYYY-MM-DD (e.g. "2026-11-08" or "2026-11-08T00:00:00.000Z"),
  // directly extract date parts to avoid UTC-to-local timezone shifts (e.g. 08/11 becoming 07/11 in UTC-3)
  const match = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    const [, year, month, day] = match;
    return `${day}/${month}/${year}`;
  }
  try {
    const d = new Date(str);
    if (isNaN(d.getTime())) return str;
    const day = String(d.getUTCDate()).padStart(2, "0");
    const month = String(d.getUTCMonth() + 1).padStart(2, "0");
    const year = d.getUTCFullYear();
    return `${day}/${month}/${year}`;
  } catch {
    return str;
  }
}

/**
 * Formats or normalizes any date representation (string, Date, ISO timestamp)
 * strictly into "YYYY-MM-DD" as required by Gloria Finance backend API endpoints.
 * Returns undefined if no date is provided or if invalid.
 */
export function formatToApiDate(date?: string | Date | null): string | undefined {
  if (!date) return undefined;
  if (typeof date === "string") {
    const trimmed = date.trim();
    if (!trimmed) return undefined;
    // If it starts with YYYY-MM-DD (e.g. "2026-11-01" or "2026-11-01T00:00:00.000Z"),
    // return the first 10 characters directly to avoid UTC timezone offset shifts
    if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
      return trimmed.slice(0, 10);
    }
    const parsed = new Date(trimmed);
    if (!isNaN(parsed.getTime())) {
      const year = parsed.getFullYear();
      const month = String(parsed.getMonth() + 1).padStart(2, "0");
      const day = String(parsed.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    }
    return undefined;
  }
  if (date instanceof Date && !isNaN(date.getTime())) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  return undefined;
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case "paid":
    case "cleared":
    case "reconciled":
    case "confirmed":
    case "approved":
    case "received":
      return "#3bd501";
    case "partial":
    case "in_review":
      return "#462371";
    case "pending":
    case "requested":
      return "#FF9E01";
    case "overdue":
    case "rejected":
    case "canceled":
    case "void":
      return "#EF4444";
    default:
      return "#6B7280";
  }
}

/** Visual emphasis for negative monetary values in financial reports. */
export function negativeAmountClass(amount: number): string {
  return amount < 0 ? 'text-rose-600 dark:text-rose-400' : '';
}
