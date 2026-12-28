import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  Download,
  FileSpreadsheet,
  FileText,
  Loader2,
  Plus,
  Receipt,
  RefreshCw,
  Scale,
} from "lucide-react";
import React, { useRef, useState } from "react";
import { useMountEffect } from "../../hooks/use-mount-effect";
import { useTranslation } from "../../i18n/useTranslation";
import { formatCurrency } from "../../lib/formatters";
import { Button, PageHeader, StatCard, StatGrid } from "../ui";

interface RecordsHeaderProps {
  totalIncome: number;
  totalExpense: number;
  netResult: number;
  currency: string;
  locale: string;
  isFetching?: boolean;
  isExporting?: boolean;
  onRefresh?: () => void;
  onOpenAddRecord: () => void;
  onExport: (format: "csv" | "pdf") => void;
}

export const RecordsHeader: React.FC<RecordsHeaderProps> = ({
  totalIncome,
  totalExpense,
  netResult,
  currency,
  locale,
  isFetching = false,
  isExporting = false,
  onRefresh,
  onOpenAddRecord,
  onExport,
}) => {
  const { t } = useTranslation();
  const formatMoney = (val: number) => formatCurrency(val, currency, locale);
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useMountEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsExportMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsExportMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  });

  const handleSelectFormat = (format: "csv" | "pdf") => {
    setIsExportMenuOpen(false);
    onExport(format);
  };

  return (
    <div className="space-y-4 font-sans">
      {/* 1. Standard Page Header */}
      <PageHeader
        className="relative"
        eyebrow={t.sidebar.treasuryAccounting}
        title={t.records.title}
        subtitle={t.records.subtitle}
        icon={<Receipt className="w-5 h-5" />}
        actions={
          <>
            {onRefresh && (
              <Button
                variant="outline"
                size="md"
                onClick={onRefresh}
                title={t.common.update}
                aria-label={t.common.update}
                disabled={isFetching}
                icon={
                  <RefreshCw
                    className={`w-4 h-4 ${
                      isFetching
                        ? "animate-spin text-[#462371] dark:text-purple-400"
                        : ""
                    }`}
                  />
                }
              >
                <span className="hidden sm:inline">{t.common.update}</span>
              </Button>
            )}

            {/* Export Dropdown */}
            <div ref={menuRef} className="sm:relative inline-block text-left">
              <Button
                variant="outline"
                size="md"
                disabled={isExporting}
                onClick={() => setIsExportMenuOpen((prev) => !prev)}
                icon={
                  isExporting ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#462371] dark:text-purple-400" />
                  ) : (
                    <Download className="w-4 h-4 text-slate-500" />
                  )
                }
                rightIcon={
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      isExportMenuOpen ? "rotate-180 text-[#462371] dark:text-purple-400" : ""
                    }`}
                  />
                }
                aria-haspopup="true"
                aria-expanded={isExportMenuOpen}
              >
                <span>{isExporting ? t.records.exporting : t.records.export}</span>
              </Button>

              {isExportMenuOpen && (
                <div
                  role="menu"
                  aria-orientation="vertical"
                  className="absolute left-4 right-4 top-full mt-2 ml-auto max-w-60 sm:left-auto sm:right-0 sm:top-auto sm:w-60 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-xl p-1.5 z-50 animate-fade-in space-y-1 font-sans"
                >
                  <Button
                    type="button"
                    role="menuitem"
                    variant="ghost"
                    size="sm"
                    fullWidth
                    onClick={() => handleSelectFormat("csv")}
                    className="group justify-start py-2 [&>span]:min-w-0 [&>span]:shrink [&>span]:whitespace-normal"
                  >
                    <span className="flex items-center gap-2.5 text-left">
                      <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-200/60 dark:border-emerald-800/60 group-hover:scale-105 transition-transform">
                        <FileSpreadsheet className="w-4 h-4" />
                      </span>
                      <span className="flex flex-col min-w-0">
                        <span className="font-bold text-slate-800 dark:text-slate-100 leading-tight">
                          {t.records.exportAsCsv}
                        </span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal leading-tight">
                          {t.records.exportCsvSubtitle}
                        </span>
                      </span>
                    </span>
                  </Button>
                  <Button
                    type="button"
                    role="menuitem"
                    variant="ghost"
                    size="sm"
                    fullWidth
                    onClick={() => handleSelectFormat("pdf")}
                    className="group justify-start py-2 [&>span]:min-w-0 [&>span]:shrink [&>span]:whitespace-normal"
                  >
                    <span className="flex items-center gap-2.5 text-left">
                      <span className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 border border-rose-200/60 dark:border-rose-800/60 group-hover:scale-105 transition-transform">
                        <FileText className="w-4 h-4" />
                      </span>
                      <span className="flex flex-col min-w-0">
                        <span className="font-bold text-slate-800 dark:text-slate-100 leading-tight">
                          {t.records.exportAsPdf}
                        </span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal leading-tight">
                          {t.records.exportPdfSubtitle}
                        </span>
                      </span>
                    </span>
                  </Button>
                </div>
              )}
            </div>

            <Button
              variant="primary"
              size="md"
              icon={<Plus className="w-4 h-4" />}
              onClick={onOpenAddRecord}
            >
              {t.common.newRecord}
            </Button>
          </>
        }
      />

      {/* 2. Quick Summary KPIs on filtered records */}
      <StatGrid columns={3}>
        <StatCard
          label={t.records.quickStats.filteredIncome}
          value={`+${formatMoney(totalIncome)}`}
          icon={<ArrowUpRight className="w-4 h-4" />}
          variant="emerald"
        />

        <StatCard
          label={t.records.quickStats.filteredExpense}
          value={`-${formatMoney(totalExpense)}`}
          icon={<ArrowDownRight className="w-4 h-4" />}
          variant="slate"
        />

        <StatCard
          label={t.records.quickStats.netResult}
          value={formatMoney(netResult)}
          icon={<Scale className="w-4 h-4" />}
          variant={netResult >= 0 ? "purple" : "slate"}
        />
      </StatGrid>
    </div>
  );
};
