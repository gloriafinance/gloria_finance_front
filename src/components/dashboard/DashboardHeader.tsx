import { FileText, LayoutDashboard, Plus, RefreshCw, TrendingUp } from "lucide-react";
import React from "react";
import { useTranslation } from "../../i18n/useTranslation";
import { resolveCurrencySymbol } from "../../lib/formatters";
import { ChurchTenant } from "../../types/gloria";
import { Button, PageHeader } from "../ui";

interface DashboardHeaderProps {
  church: ChurchTenant;
  isApiFetching?: boolean;
  onRefreshApiData?: () => void;
  onOpenAddRecord: () => void;
  onNavigateToTab: (tab: string) => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  church,
  isApiFetching = false,
  onRefreshApiData,
  onOpenAddRecord,
  onNavigateToTab,
}) => {
  const { t } = useTranslation();
  const activeCurrency = resolveCurrencySymbol(
    church.currency || church.symbolFormatMoney || "R$",
  );

  return (
    <PageHeader
      eyebrow={t.sidebar?.treasuryAccounting || "Tesouraria & Contabilidade"}
      title={t.dashboard.title}
      subtitle="Painel executivo com consolidação contábil ativa, demonstrativos e liquidez financeira."
      count={`Outubro 2026 · ${activeCurrency}`}
      icon={<LayoutDashboard className="w-5 h-5" />}
      actions={
        <>
          {onRefreshApiData && (
            <Button
              variant="outline"
              size="md"
              onClick={onRefreshApiData}
              disabled={isApiFetching}
              isLoading={isApiFetching}
              icon={<RefreshCw className="w-4 h-4" />}
              title={t.common.refresh}
            >
              <span className="hidden sm:inline">
                {isApiFetching ? t.common.loading : t.common.update}
              </span>
            </Button>
          )}

          <Button
            variant="outline"
            size="md"
            onClick={() => onNavigateToTab("dre")}
            icon={<FileText className="w-4 h-4 text-slate-500" />}
            title="Demonstrativo de Resultado do Exercício"
          >
            <span>DRE</span>
          </Button>

          <Button
            variant="outline"
            size="md"
            onClick={() => onNavigateToTab("cash_flow")}
            icon={<TrendingUp className="w-4 h-4 text-slate-500" />}
            title="Relatório de Fluxo de Caixa"
          >
            <span className="hidden lg:inline">
              {t.dashboard.cashFlowButton}
            </span>
            <span className="lg:hidden">Fluxo</span>
          </Button>

          <Button
            variant="primary"
            size="md"
            icon={<Plus className="w-4 h-4" />}
            onClick={onOpenAddRecord}
          >
            <span>{t.common.newRecord}</span>
          </Button>
        </>
      }
    />
  );
};
