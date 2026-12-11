import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { AuthGuard } from './components/auth/AuthGuard';
import { LoginPage } from './pages/LoginPage';
import { MemberRegistrationPage } from './pages/MemberRegistrationPage';
import { AsaasConnectPage } from './pages/AsaasConnectPage';
import { DashboardPage } from './pages/DashboardPage';
import { FinancialRecordsPage } from './pages/FinancialRecordsPage';
import { CommitmentsPage } from './pages/CommitmentsPage';
import { PurchasesPage } from './pages/PurchasesPage';
import { RecurringPaymentsPage } from './pages/RecurringPaymentsPage';
import { RecurringPaymentsMonthlyPage } from './pages/RecurringPaymentsMonthlyPage';
import { MembersPage } from './pages/MembersPage';
import { DevotionalPage } from './pages/DevotionalPage';
import { SchedulePage } from './pages/SchedulePage';
import { PatrimonyPage } from './pages/PatrimonyPage';
import { DreReportPage } from './pages/DreReportPage';
import { CashFlowReportPage } from './pages/CashFlowReportPage';
import { RolesPermissionsPage } from './pages/RolesPermissionsPage';
import { SettingsPage } from './pages/SettingsPage';
import { FinancialConfigurationPage } from './pages/FinancialConfigurationPage';
import { UiKitPage } from './pages/UiKitPage';
import { WhatsappCallbackPage } from './pages/WhatsappCallbackPage';

export default function App() {
  return (
    <Routes>
      {/* Standalone Authentication Route */}
      <Route path="/login" element={<LoginPage />} />

      {/* Public member registration reached from the invitation link */}
      <Route
        path="/member-registration"
        element={<MemberRegistrationPage />}
      />
      <Route
        path="/member-registration/:token"
        element={<MemberRegistrationPage />}
      />

      {/* WhatsApp OAuth callback - protected but outside the ERP shell */}
      <Route
        path="/integrations/whatsapp/callback"
        element={
          <AuthGuard>
            <WhatsappCallbackPage />
          </AuthGuard>
        }
      />

      {/* Main ERP Layout - Protected with AuthGuard */}
      <Route
        element={
          <AuthGuard>
            <RootLayout />
          </AuthGuard>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/records" element={<FinancialRecordsPage />} />
        <Route path="/commitments" element={<CommitmentsPage />} />
        <Route path="/purchases" element={<PurchasesPage />} />
        <Route
          path="/recurring-payments"
          element={<RecurringPaymentsMonthlyPage />}
        />
        <Route
          path="/recurring-payments/configuration"
          element={<RecurringPaymentsPage />}
        />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/devotional" element={<DevotionalPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/patrimony" element={<PatrimonyPage />} />
        <Route path="/dre" element={<DreReportPage />} />
        <Route path="/cash-flow" element={<CashFlowReportPage />} />
        <Route path="/roles" element={<RolesPermissionsPage />} />
        <Route
          path="/financial-configuration"
          element={<FinancialConfigurationPage />}
        />
        <Route path="/settings" element={<SettingsPage />} />
        <Route
          path="/financial-configuration/accounts/asaas"
          element={<AsaasConnectPage />}
        />
        <Route path="/ui-kit" element={<UiKitPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
