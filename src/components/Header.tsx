import {
  AlertCircle,
  Bell,
  Calendar,
  CheckCircle2,
  Globe,
  Lock,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Sparkles,
  Sun,
  Unlock,
} from "lucide-react";
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { SupportedLang } from "../i18n/translations";
import { useTranslation } from "../i18n/useTranslation";
import { useGloriaStore } from "../store/useGloriaStore";
import { BankAccount, ChurchTenant } from "../types/gloria";

interface HeaderProps {
  church?: ChurchTenant;
  accounts?: BankAccount[];
  activeTabTitle?: string;
  onOpenAddRecord?: () => void;
  onOpenAssistant?: () => void;
  pendingPayablesCount?: number;
  currentMonthStatus?: "OPEN" | "CLOSED";
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAddRecord,
  onOpenAssistant,
  pendingPayablesCount = 0,
  currentMonthStatus = "OPEN",
}) => {
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  // i18n
  const { t, currentLang, changeLanguage } = useTranslation();

  // Store Fallbacks
  const storeOpenAdd = useGloriaStore((s) => s.openAddRecord);
  const storeOpenAssistant = useGloriaStore((s) => s.openAssistant);
  const isDarkMode = useGloriaStore((s) => s.isDarkMode);
  const toggleDarkMode = useGloriaStore((s) => s.toggleDarkMode);
  const isSidebarCollapsed = useGloriaStore((s) => s.isSidebarCollapsed);
  const toggleSidebar = useGloriaStore((s) => s.toggleSidebar);

  const handleOpenAddRecord = onOpenAddRecord || storeOpenAdd;
  const handleOpenAssistant = onOpenAssistant || storeOpenAssistant;

  const hasPageRecordAction =
    location.pathname === "/records" ||
    location.pathname === "/" ||
    location.pathname === "/dashboard";

  const currentMonthName = new Date().toLocaleString(
    currentLang === "pt-BR"
      ? "pt-BR"
      : currentLang === "en"
        ? "en-US"
        : "es-CL",
    { month: "long", year: "numeric" },
  );
  const capitalizedMonth =
    currentMonthName.charAt(0).toUpperCase() + currentMonthName.slice(1);

  // Dynamic route titles using i18n
  const getRouteTitle = (pathname: string) => {
    if (pathname.startsWith("/recurring-payments")) {
      return t.sidebar.recurringPayments;
    }

    switch (pathname) {
      case "/":
      case "/dashboard":
        return t.sidebar.dashboard;
      case "/records":
        return t.sidebar.records;
      case "/commitments":
        return t.sidebar.commitments;
      case "/purchases":
        return t.sidebar.purchases;
      case "/dre":
        return t.sidebar.incomeStatement;
      case "/cash-flow":
        return t.sidebar.cashFlow;
      case "/members":
        return t.sidebar.members;
      case "/patrimony":
        return t.sidebar.patrimony;
      case "/schedule":
        return t.sidebar.schedule;
      case "/devotional":
        return t.sidebar.devotional;
      case "/roles":
        return t.sidebar.roles;
      case "/financial-configuration":
        return t.sidebar.financialConfiguration;
      case "/settings":
        return t.sidebar.settings;
      case "/ui-kit":
        return "UI Kit / Design System";
      default:
        return t.sidebar.dashboard;
    }
  };

  const activeTitle = getRouteTitle(location.pathname);

  const langOptions: { code: SupportedLang; label: string; flag: string }[] = [
    { code: "pt-BR", label: "Português (Brasil)", flag: "🇧🇷" },
    { code: "es", label: "Español", flag: "🇪🇸" },
    { code: "en", label: "English", flag: "🇺🇸" },
  ];

  return (
    <header className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-b border-slate-200/80 dark:border-slate-800 sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 gap-2 sm:gap-4">
        {/* Left: Gloria Finance Brand Logo, Sidebar Toggle & Current Active Module */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleSidebar}
              className="p-1.5 rounded-xl text-slate-500 hover:text-[#462371] hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
              title={
                isSidebarCollapsed
                  ? t.sidebar.expandSidebar
                  : t.sidebar.collapseSidebar
              }
              aria-label="Toggle sidebar"
            >
              {isSidebarCollapsed ? (
                <PanelLeftOpen className="w-5 h-5 text-[#462371] dark:text-purple-300" />
              ) : (
                <PanelLeftClose className="w-5 h-5" />
              )}
            </button>

            <img
              src={
                isDarkMode
                  ? "/images/whiteLogoHorizontal.png"
                  : "/images/logoHorizontal.png"
              }
              alt="Glória Finance"
              className="h-7 w-auto object-contain hidden sm:block"
              onError={(e) => {
                const target = e.currentTarget;
                target.onerror = null;
                target.src = isDarkMode
                  ? "/images/whiteLogo.png"
                  : "/images/logo.png";
              }}
            />
          </div>

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" />

          {/* Current Module Title */}
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs sm:text-sm font-bold text-[#462371] dark:text-purple-300 truncate">
              {activeTitle}
            </span>
          </div>

          {/* Current Accounting Period Status Badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
            <Calendar className="w-3.5 h-3.5 text-[#462371] dark:text-purple-300" />
            <span className="font-medium text-[11px]">{capitalizedMonth}</span>
            <span className="text-slate-300 dark:text-slate-600 text-[10px]">
              ·
            </span>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 ${
                currentMonthStatus === "OPEN"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-slate-100 text-slate-600 border border-slate-200"
              }`}
            >
              {currentMonthStatus === "OPEN" ? (
                <>
                  <Unlock className="w-2.5 h-2.5" /> {t.common.monthOpen}
                </>
              ) : (
                <>
                  <Lock className="w-2.5 h-2.5" /> {t.common.monthClosed}
                </>
              )}
            </span>
          </div>
        </div>

        {/* Right: Language Selector, AI Advisor, Notifications, Theme & Action Button */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
              title="Mudar idioma / Cambiar idioma / Change language"
            >
              <Globe className="w-3.5 h-3.5 text-[#462371] dark:text-purple-300" />
              <span className="uppercase font-mono text-[11px]">
                {currentLang === "pt-BR" ? "PT" : currentLang.toUpperCase()}
              </span>
            </button>

            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 p-1.5 text-xs z-50 animate-fade-in">
                {langOptions.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => {
                      changeLanguage(opt.code);
                      setShowLangMenu(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                      currentLang === opt.code
                        ? "bg-purple-50 dark:bg-purple-950/60 text-[#462371] dark:text-purple-300 font-bold"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{opt.flag}</span>
                      <span>{opt.label}</span>
                    </span>
                    {currentLang === opt.code && (
                      <span className="text-xs">✓</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* AI Advisor Trigger */}
          <button
            onClick={() => handleOpenAssistant()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-purple-200/80 dark:border-purple-900/60 bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 dark:hover:bg-purple-950/70 text-[#462371] dark:text-purple-200 text-xs font-semibold transition-all hover:scale-[1.01] cursor-pointer"
            title={t.header.aiTitle}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF9E01]" />
            <span className="hidden sm:inline">{t.header.gloriaAi}</span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg text-slate-500 hover:text-[#462371] hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title={t.header.notifications}
            >
              <Bell className="w-4 h-4" />
              {pendingPayablesCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF9E01]" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 p-3 space-y-2 text-xs z-50 animate-fade-in">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {t.header.alertsTitle}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {t.header.realTime}
                  </span>
                </div>

                {pendingPayablesCount > 0 ? (
                  <div className="p-2.5 rounded-lg bg-[#FF9E01]/10 dark:bg-[#FF9E01]/20 border border-[#FF9E01]/30 dark:border-[#FF9E01]/40 text-amber-900 dark:text-amber-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-[#FF9E01] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block">
                        {t.header.pendingCommitmentsTitle}
                      </span>
                      <span className="text-[11px] text-[#FF9E01]">
                        {t.header.pendingCommitmentsDesc} (
                        {pendingPayablesCount})
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="py-4 text-center text-slate-400 text-xs">
                    {t.header.noOverdue}
                  </div>
                )}

                <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 text-[11px] flex items-center gap-2 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{t.header.septemberAuditDesc}</span>
                </div>
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleDarkMode}
            className="p-2 rounded-lg text-slate-500 hover:text-[#462371] hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title={isDarkMode ? t.header.lightMode : t.header.darkMode}
            aria-label={isDarkMode ? t.header.lightMode : t.header.darkMode}
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4 text-[#FF9E01]" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {/* Primary Action Button in Gloria Brand Purple (hidden on pages that already have dedicated record CTAs) */}
          {!hasPageRecordAction && (
            <button
              onClick={() => handleOpenAddRecord()}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#462371] hover:bg-[#321856] text-white text-xs font-bold shadow-sm shadow-[#462371]/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>{t.common.newRecord}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
