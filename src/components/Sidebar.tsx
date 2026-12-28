import {
  BookOpen,
  Building2,
  CalendarDays,
  FileCheck2,
  FileSpreadsheet,
  HandCoins,
  Landmark,
  LayoutDashboard,
  LogOut,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Receipt,
  Repeat,
  ShieldAlert,
  ShoppingCart,
  Sliders,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import React from "react";
import { useMountEffect } from "../hooks/use-mount-effect";
import { useLocation, useNavigate } from "react-router-dom";
import { useAccountsPayableQuery } from "../hooks/useAccountPayableApiQueries";
import { useChurchProfileQuery } from "../hooks/useChurchProfileQuery";
import { useTranslation } from "../i18n/useTranslation";
import { useAuthStore } from "../store/useAuthStore";
import { useGloriaStore } from "../store/useGloriaStore";
import { ChurchTenant } from "../types/gloria";
import { Button, Tooltip } from "./ui";
export type GloriaTab =
  | "dashboard"
  | "records"
  | "contributions"
  | "commitments"
  | "purchases"
  | "recurring_payments"
  | "schedule"
  | "devotional"
  | "dre"
  | "cash_flow"
  | "roles"
  | "settings"
  | "financial_configuration"
  | "assistant"
  | "members"
  | "patrimony"
  | "uikit";

interface SidebarProps {
  activeTab?: GloriaTab;
  onSelectTab?: (tab: GloriaTab) => void;
  pendingPayablesCount?: number;
  church?: ChurchTenant;
}

interface NavItem {
  id: GloriaTab;
  path: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  highlight?: boolean;
}

interface NavGroup {
  groupTitle: string;
  items: NavItem[];
}

interface ChurchAvatarProps {
  name: string;
  logoUrl?: string;
  size: "sm" | "lg";
  className?: string;
  onClick?: () => void;
  title?: string;
}

const ChurchAvatar: React.FC<ChurchAvatarProps> = ({
  name,
  logoUrl,
  size,
  className = "",
  onClick,
  title,
}) => {
  const [logoFailed, setLogoFailed] = React.useState(false);
  const initials = name.slice(0, 2).toUpperCase();
  const sizeClass =
    size === "lg"
      ? "w-10 h-10 rounded-xl text-sm"
      : "w-8 h-8 rounded-lg text-xs";

  return (
    <div
      className={`${sizeClass} bg-purple-50 dark:bg-purple-950/60 border border-purple-100 dark:border-purple-900/60 flex items-center justify-center text-[#462371] dark:text-purple-300 font-black font-gloria-title shrink-0 overflow-hidden ${className}`}
      onClick={onClick}
      title={title}
    >
      {logoUrl && !logoFailed ? (
        <img
          src={logoUrl}
          alt={`Logo de ${name}`}
          className="w-full h-full object-contain p-0.5"
          onError={() => setLogoFailed(true)}
        />
      ) : (
        initials
      )}
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = (props) => {
  const navigate = useNavigate();
  const location = useLocation();

  // i18n
  const { t } = useTranslation();

  // Zustand Store
  const storeChurch = useGloriaStore((s) => s.church);
  const openAssistant = useGloriaStore((s) => s.openAssistant);
  const isSidebarCollapsed = useGloriaStore((s) => s.isSidebarCollapsed);
  const toggleSidebar = useGloriaStore((s) => s.toggleSidebar);
  const setSidebarCollapsed = useGloriaStore((s) => s.setSidebarCollapsed);

  useMountEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && window.matchMedia("(max-width: 767px)").matches) {
        setSidebarCollapsed(true);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  });

  // Dedicated Auth & Session Store
  const currentUser = useAuthStore((s) => s.currentUser);
  const churchSession = useAuthStore((s) => s.churchSession);
  const sessionCountry = useAuthStore((s) => s.country);
  const logout = useAuthStore((s) => s.logout);
  const logoutUser = useGloriaStore((s) => s.logoutUser);
  const { data: churchProfile } = useChurchProfileQuery();

  // Derive real active church metadata dynamically from authenticated session
  const effectiveChurchName =
    churchSession?.name ||
    props.church?.name ||
    storeChurch.name ||
    "Sede Local";
  const effectiveChurchLogoUrl = churchProfile?.logoUrl;

  // The authenticated session is the single source of truth for the active church.
  const effectiveChurchLocation =
    churchSession?.country?.trim() ||
    sessionCountry?.trim() ||
    "Sede registrada";

  // Pending payables badge comes from the same API contract used by /commitments.
  // No local/mock counts: when the API has no token or no records the badge is hidden.
  const { data: payablesData } = useAccountsPayableQuery({ status: "" });
  const apiPendingPayablesCount = (payablesData?.results ?? []).filter(
    (payable) => payable.status?.toUpperCase() !== "PAID",
  ).length;
  const pendingPayablesCount =
    props.pendingPayablesCount ?? apiPendingPayablesCount;

  const navigationGroups: NavGroup[] = [
    {
      groupTitle: t.sidebar.treasuryAccounting,
      items: [
        {
          id: "dashboard",
          path: "/dashboard",
          label: t.sidebar.dashboard,
          icon: LayoutDashboard,
        },
        {
          id: "records",
          path: "/records",
          label: t.sidebar.records,
          icon: Receipt,
        },
        {
          id: "contributions",
          path: "/contributions",
          label: t.sidebar.contributions,
          icon: HandCoins,
        },
        {
          id: "commitments",
          path: "/commitments",
          label: t.sidebar.commitments,
          icon: FileCheck2,
          badge: pendingPayablesCount > 0 ? pendingPayablesCount : undefined,
        },
        {
          id: "recurring_payments",
          path: "/recurring-payments",
          label: t.sidebar.recurringPayments,
          icon: Repeat,
        },
        {
          id: "purchases",
          path: "/purchases",
          label: t.sidebar.purchases,
          icon: ShoppingCart,
        },
      ],
    },
    {
      groupTitle: t.sidebar.financialReports,
      items: [
        {
          id: "dre",
          path: "/dre",
          label: t.sidebar.incomeStatement,
          icon: FileSpreadsheet,
        },
        {
          id: "cash_flow",
          path: "/cash-flow",
          label: t.sidebar.cashFlow,
          icon: TrendingUp,
        },
      ],
    },
    {
      groupTitle: t.sidebar.administrationMembers,
      items: [
        {
          id: "members",
          path: "/members",
          label: t.sidebar.members,
          icon: Users,
        },
        // {
        //   id: "patrimony",
        //   path: "/patrimony",
        //   label: t.sidebar.patrimony,
        //   icon: Building2,
        // },
        {
          id: "schedule",
          path: "/schedule",
          label: t.sidebar.schedule,
          icon: CalendarDays,
        },
        // {
        //   id: "devotional",
        //   path: "/devotional",
        //   label: t.sidebar.devotional,
        //   icon: BookOpen,
        // },
      ],
    },
    {
      groupTitle: t.sidebar.systemGovernance,
      items: [
        {
          id: "financial_configuration",
          path: "/financial-configuration",
          label: t.sidebar.financialConfiguration,
          icon: Landmark,
        },
        {
          id: "settings",
          path: "/settings",
          label: t.sidebar.settings,
          icon: Sliders,
        },
        // {
        //   id: "roles",
        //   path: "/roles",
        //   label: t.sidebar.roles,
        //   icon: ShieldAlert,
        // },
        // {
        //   id: "uikit",
        //   path: "/ui-kit",
        //   label: "UI Kit / Design System",
        //   icon: Palette,
        // },
      ],
    },
  ];

  const handleNavigation = (item: NavItem) => {
    if (props.onSelectTab) {
      props.onSelectTab(item.id);
    }
    navigate(item.path);

    // Close the mobile drawer after navigation without changing desktop collapse state.
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) {
      setSidebarCollapsed(true);
    }
  };

  const handleLogout = () => {
    logout();
    logoutUser();
    navigate("/login");
  };

  return (
    <>
      {!isSidebarCollapsed && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={t.sidebar.collapseSidebar}
          title={t.sidebar.collapseSidebar}
          onClick={toggleSidebar}
          className="md:hidden absolute inset-0 z-20 rounded-none p-0 bg-slate-950/30 hover:bg-slate-950/30"
        />
      )}
      <aside
        id="gloria-sidebar-navigation"
        className={`${
        isSidebarCollapsed
          ? "w-20 max-md:hidden"
          : "w-64 max-md:absolute max-md:inset-y-0 max-md:left-0 max-md:shadow-2xl"
      } bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 flex flex-col h-full border-r border-slate-200/80 dark:border-slate-800 shrink-0 select-none transition-all duration-300 ease-in-out relative z-30`}
    >
      {/* 1. Active Tenant Presentation (Dynamic Church Session) */}
      {!isSidebarCollapsed ? (
        <div className="p-3.5 border-b border-slate-200/80 dark:border-slate-800">
          <div className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/70">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <ChurchAvatar
                  key={effectiveChurchLogoUrl || "church-initials"}
                  name={effectiveChurchName}
                  logoUrl={effectiveChurchLogoUrl}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-xs text-slate-900 dark:text-white truncate font-gloria-title">
                    {effectiveChurchName}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {effectiveChurchLocation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-3 border-b border-slate-200/80 dark:border-slate-800 flex flex-col items-center gap-2">
          <ChurchAvatar
            key={effectiveChurchLogoUrl || "church-initials"}
            name={effectiveChurchName}
            logoUrl={effectiveChurchLogoUrl}
            size="lg"
            className="cursor-pointer shadow-xs hover:scale-105 transition-transform"
            title={`${effectiveChurchName} (${effectiveChurchLocation})`}
            onClick={toggleSidebar}
          />
          <Button
            type="button"
            variant="ghost"
            size="xs"
            icon={<PanelLeftOpen className="w-4 h-4 text-[#462371] dark:text-purple-300" />}
            onClick={toggleSidebar}
            title={t.sidebar.expandSidebar}
            aria-label={t.sidebar.expandSidebar}
            className="h-8 w-8"
          />
        </div>
      )}

      {/* 2. Navigation Groups */}
      {!isSidebarCollapsed ? (
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-5 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700 scrollbar-track-transparent">
          {navigationGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              <span className="px-3 text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
                {group.groupTitle}
              </span>
              <div className="space-y-0.5 pt-1">
                {group.items.map((item) => {
                  const isActive =
                    location.pathname === item.path ||
                    (item.path === "/dashboard" && location.pathname === "/") ||
                    (item.path !== "/dashboard" &&
                      location.pathname.startsWith(`${item.path}/`));
                  const Icon = item.icon;

                  return (
                    <Button
                      key={item.id}
                      variant={isActive ? "primary" : "ghost"}
                      size="sm"
                      fullWidth
                      onClick={() => handleNavigation(item)}
                      title={item.label}
                      className="group justify-start py-2 [&>span]:w-full"
                    >
                      <span className="flex w-full items-center justify-between gap-2">
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-colors ${
                              isActive
                                ? "text-white"
                                : "text-slate-400 group-hover:text-[#462371] dark:text-slate-500 dark:group-hover:text-purple-300"
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>

                        {item.badge !== undefined && item.badge > 0 && (
                          <span
                            className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full ${
                              isActive
                                ? "bg-[#FF9E01] text-[#321856]"
                                : "bg-rose-500 text-white"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </span>
                    </Button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-2 py-3 space-y-3 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700 scrollbar-track-transparent">
          {navigationGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              {gIdx > 0 && (
                <div className="w-8 h-px bg-slate-200 dark:bg-slate-800 mx-auto my-2" />
              )}
              <div className="space-y-1.5">
                {group.items.map((item) => {
                  const isActive =
                    location.pathname === item.path ||
                    (item.path === "/dashboard" && location.pathname === "/") ||
                    (item.path !== "/dashboard" &&
                      location.pathname.startsWith(`${item.path}/`));
                  const Icon = item.icon;

                  return (
                    <Tooltip
                      key={item.id}
                      label={item.label}
                      className="group flex justify-center"
                    >
                      <Button
                        variant={isActive ? "primary" : "ghost"}
                        size="sm"
                        onClick={() => handleNavigation(item)}
                        aria-label={item.label}
                        title={item.label}
                        className="relative h-10 w-11"
                      >
                        <Icon
                          className={`w-5 h-5 transition-colors ${
                            isActive
                              ? "text-white"
                              : "text-slate-400 group-hover:text-[#462371] dark:text-slate-500 dark:group-hover:text-purple-300"
                          }`}
                        />
                        {item.badge !== undefined && item.badge > 0 && (
                          <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9px] font-mono font-bold flex items-center justify-center border-2 border-white dark:border-slate-900">
                            {item.badge}
                          </span>
                        )}
                      </Button>
                    </Tooltip>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Gloria AI Floating trigger banner */}
      {!isSidebarCollapsed ? (
        <div className="p-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            fullWidth
            onClick={() => openAssistant()}
            className="group justify-start py-3 [&>span]:w-full"
          >
            <span className="flex w-full items-center justify-between gap-2">
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="p-1.5 rounded-lg bg-purple-100 text-[#462371] dark:bg-purple-900/60 dark:text-purple-200 shrink-0">
                  <Sparkles className="w-4 h-4" />
                </span>
                <span className="text-left min-w-0">
                  <span className="block font-bold text-slate-900 dark:text-white leading-tight">
                    {t.header.gloriaAi}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block leading-tight truncate">
                    {t.header.aiTitle}
                  </span>
                </span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 text-[#462371] dark:text-purple-300 border border-purple-200 dark:border-purple-900/60 shrink-0">
                IA
              </span>
            </span>
          </Button>
        </div>
      ) : (
        <div className="p-2 flex justify-center">
          <Tooltip label={t.header.gloriaAi} className="group">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              icon={<Sparkles className="w-5 h-5 transition-transform group-hover:scale-110" />}
              onClick={() => openAssistant()}
              aria-label={t.header.gloriaAi}
              title={t.header.gloriaAi}
              className="h-10 w-11"
            />
          </Tooltip>
        </div>
      )}

      {/* 4. User Profile Card & Sign out */}
      {!isSidebarCollapsed ? (
        <div className="p-3 border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#462371] border border-[#321856]/20 flex items-center justify-center text-white text-xs font-bold font-gloria-title shrink-0">
                {currentUser.avatarInitials || "AB"}
              </div>
              <div className="min-w-0">
                <span className="font-bold text-xs text-slate-900 dark:text-white block truncate leading-tight">
                  {currentUser.name}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate leading-tight">
                  {currentUser.roleTitle || currentUser.role}
                </span>
              </div>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              icon={<LogOut className="w-4 h-4" />}
              onClick={handleLogout}
              title={t.sidebar.logout}
              aria-label={t.sidebar.logout}
              className="h-8 w-8"
            />
          </div>
        </div>
      ) : (
        <div className="p-2.5 border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900 flex flex-col items-center gap-2">
          <div className="relative group">
            <div className="w-9 h-9 rounded-full bg-[#462371] border border-[#321856]/20 flex items-center justify-center text-white text-xs font-bold font-gloria-title shrink-0 cursor-default">
              {currentUser.avatarInitials || "AB"}
            </div>
            <div className="absolute left-full ml-3 bottom-0 px-2.5 py-1.5 rounded-lg bg-slate-900/95 dark:bg-slate-800 border border-slate-700 text-white text-xs font-semibold whitespace-nowrap shadow-xl z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              <span className="block font-bold">{currentUser.name}</span>
              <span className="block text-[10px] text-slate-300">
                {currentUser.roleTitle || currentUser.role}
              </span>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="xs"
            icon={<LogOut className="w-4 h-4" />}
            onClick={handleLogout}
            title={t.sidebar.logout}
            aria-label={t.sidebar.logout}
            className="h-8 w-8"
          />
        </div>
      )}
    </aside>
    </>
  );
};
