import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  X,
  Moon,
  Sun,
  Globe,
  ChevronDown,
  Check,
  Coins,
  Link2,
} from 'lucide-react';
import { useGloriaStore } from '../store/useGloriaStore';
import { useAuthStore } from '../store/useAuthStore';
import { useMountEffect } from '../hooks/use-mount-effect';
import { GloriaLoginResponse } from '../types/gloria';
import { resolveCurrencySymbol, parseJwtPayload } from '../lib/formatters';
import { buildApiUrl } from '../lib/apiConfig';
import { useTranslation } from '../i18n/useTranslation';
import { Button } from '../components/ui';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as any)?.from?.pathname || '/dashboard';
  const { t, currentLang, changeLanguage } = useTranslation();
  const text = t.login;

  // Domain Store (UI theme & church profile)
  const updateChurch = useGloriaStore((s) => s.updateChurch);
  const isDarkMode = useGloriaStore((s) => s.isDarkMode);
  const toggleDarkMode = useGloriaStore((s) => s.toggleDarkMode);

  // Dedicated Auth & Session Store
  const setSessionFromLogin = useAuthStore((s) => s.setSessionFromLogin);

  // Sync dark mode class once on mount
  useMountEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', isDarkMode);
    }
  });

  // Local Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  // States: Idle, Loading, Error, Success
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [loginFeedback, setLoginFeedback] = useState<string | null>(null);

  const languageOptions = [
    { code: 'pt-BR' as const, label: 'Português (Brasil)', flag: '🇧🇷' },
    { code: 'es' as const, label: 'Español', flag: '🇪🇸' },
    { code: 'en' as const, label: 'English', flag: '🇺🇸' },
  ];
  const selectedLanguage = languageOptions.find((option) => option.code === currentLang)!;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoginFeedback(null);

    const cleanEmail = email.trim();
    const cleanPassword = password;

    if (!cleanEmail) {
      setErrorMessage(text.emptyEmail);
      return;
    }

    if (!cleanPassword) {
      setErrorMessage(text.emptyPassword);
      return;
    }

    setIsLoading(true);

    try {
      // Connect to Gloria Finance API backend login endpoint
      const response = await fetch(buildApiUrl('/api/v1/user/login'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: cleanEmail,
          password: cleanPassword,
        }),
      });

      const data = await response.json();

      if (response.ok && data?.token) {
        // Success 200 from Gloria Finance API
        const loginData: GloriaLoginResponse = data;
        setSessionFromLogin(loginData);

        // Synchronize church presentation tokens in domain store
        const jwtPayload = parseJwtPayload<any>(loginData.token);
        const churchObj =
          loginData.church ||
          (jwtPayload?.churchId
            ? {
                churchId: jwtPayload.churchId,
                name: jwtPayload.name ? `Igreja ${jwtPayload.name}` : 'Igreja Local',
                country: jwtPayload.country || 'BR',
                symbolFormatMoney: jwtPayload.symbolFormatMoney || 'R$',
                lang: jwtPayload.lang || 'pt-BR',
                asaasConnect: false,
              }
            : null);

        if (churchObj) {
          const rawSymbol = churchObj.symbolFormatMoney || 'R$';
          const resolvedCurrency = resolveCurrencySymbol(rawSymbol);
          updateChurch({
            id: churchObj.churchId,
            name: churchObj.name,
            country: churchObj.country || 'BR',
            symbolFormatMoney: rawSymbol,
            currency: resolvedCurrency,
            lang: churchObj.lang || 'pt-BR',
            asaasConnect: churchObj.asaasConnect ?? loginData.asaasConnect ?? false,
          });
        }

        setLoginFeedback(text.success);
        navigate(fromPath, { replace: true });
        return;
      }

      // The API is the only source of truth for authentication.
      if (response.status === 400 || response.status === 401 || response.status === 422) {
        const msg = data?.message || text.invalidCredentials;
        setErrorMessage(msg);
      } else {
        const msg = data?.message || `${text.serverError} (${response.status}). ${text.tryAgain}`;
        setErrorMessage(msg);
      }
    } catch (err: any) {
      console.error('Error al conectar con backend de login:', err);
      setErrorMessage(text.connectionError);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-stretch font-sans select-none">
      {/* Left Brand Panel (Desktop only) */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-5/12 bg-gradient-to-br from-[#462371] via-[#321856] to-[#1b0c2e] p-12 text-white flex-col justify-between relative overflow-hidden">
        {/* Subtle background ambient glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#3bd501]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Product logo */}
        <div className="relative z-10 space-y-4">
          <img
            src="/images/whiteLogoHorizontal.png"
            alt="Gloria Finance"
            className="h-10 w-auto object-contain"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              if (!target.src.includes('logoHorizontal')) {
                target.src = '/images/logoHorizontal.png';
              }
            }}
          />
        </div>

        {/* Center: Hero Value Proposition */}
        <div className="relative z-10 space-y-6 my-auto py-8">
          <div className="space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF9E01]">
              {text.heroEyebrow}
            </span>
            <h1 className="text-3xl xl:text-4xl font-black text-white tracking-tight leading-tight">
              {text.heroTitle}
            </h1>
            <p className="text-purple-200 text-sm leading-relaxed max-w-md pt-2">
              {text.heroDescription}
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-xs text-purple-100">
              <div className="w-6 h-6 rounded-lg bg-emerald-400/20 text-[#3bd501] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span>{text.featureAccounting}</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-purple-100">
              <div className="w-6 h-6 rounded-lg bg-[#FF9E01]/20 text-[#FF9E01] flex items-center justify-center shrink-0">
                <Coins className="w-4 h-4" />
              </div>
              <span>{text.featureMulticurrency}</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-purple-100">
              <div className="w-6 h-6 rounded-lg bg-purple-400/20 text-purple-200 flex items-center justify-center shrink-0">
                <Link2 className="w-4 h-4" />
              </div>
              <span>{text.featureIntegrations}</span>
            </div>
          </div>

          {/* Scripture Verse Quote */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-xs space-y-1">
            <p className="italic text-purple-200">
              {text.scriptureQuote}
            </p>
            <span className="block text-[11px] font-bold text-[#FF9E01]">
              {text.scriptureReference}
            </span>
          </div>
        </div>

        {/* Bottom Security Note & CNPJ */}
        <div className="relative z-10 flex items-center justify-between text-[11px] text-purple-300/85 border-t border-white/10 pt-4">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{text.securityNote}</span>
          </div>
          <span className="font-mono text-[10px] text-purple-200">
            {text.taxIdLabel}: 43.716.343/0001-60
          </span>
        </div>
      </div>

      {/* Right Login Card Panel */}
      <div className="flex-1 bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 sm:p-12 overflow-y-auto transition-colors duration-200">
        <div className="w-full max-w-md space-y-6 animate-fade-in py-6">
          {/* Language and theme controls */}
          <div className="flex items-center justify-between gap-2">
            <div className="relative" onKeyDown={(event) => {
              if (event.key === 'Escape') setShowLanguageMenu(false);
            }}>
              <Button
                variant="outline"
                size="xs"
                className="h-[34px] min-h-[34px] px-3 text-[11px]"
                icon={<Globe className="h-3.5 w-3.5 text-[#462371] dark:text-purple-300" />}
                rightIcon={<ChevronDown className="h-3.5 w-3.5" />}
                aria-label={text.language}
                aria-haspopup="menu"
                aria-expanded={showLanguageMenu}
                onClick={() => setShowLanguageMenu((open) => !open)}
              >
                {selectedLanguage.flag} {selectedLanguage.label}
              </Button>

              {showLanguageMenu && (
                <div
                  role="menu"
                  aria-label={text.language}
                  className="absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-1.5 text-sm text-slate-800 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                >
                  {languageOptions.map((option) => {
                    const isSelected = currentLang === option.code;
                    return (
                      <Button
                        key={option.code}
                        variant="ghost"
                        size="md"
                        fullWidth
                        role="menuitemradio"
                        aria-checked={isSelected}
                        className={`justify-start rounded-xl px-3 py-3 text-left ${
                          isSelected
                            ? 'bg-purple-50 font-bold text-[#462371] hover:bg-purple-50 dark:bg-purple-950/60 dark:text-purple-300 dark:hover:bg-purple-950/60'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                        onClick={() => {
                          changeLanguage(option.code);
                          setShowLanguageMenu(false);
                        }}
                      >
                        <span className="flex w-full items-center gap-3">
                          <span aria-hidden="true">{option.flag}</span>
                          <span className="flex-1">{option.label}</span>
                          {isSelected && <Check className="h-4 w-4" aria-hidden="true" />}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              )}
            </div>
            <Button
              variant="outline"
              size="xs"
              className="h-[34px] min-h-[34px] px-3 text-[11px]"
              icon={isDarkMode
                ? <Sun className="h-4 w-4 text-[#FF9E01]" />
                : <Moon className="h-4 w-4 text-purple-600" />}
              onClick={toggleDarkMode}
              title={isDarkMode ? t.header.lightMode : t.header.darkMode}
            >
              {isDarkMode ? text.themeLight : text.themeDark}
            </Button>
          </div>

          {/* Mobile Header (visible only on small screens) */}
          <div className="lg:hidden text-center space-y-2">
            <img
              src="/images/logoHorizontal.png"
              alt="Gloria Finance"
              className="h-9 mx-auto object-contain"
            />
          </div>

          {/* Form Card */}
          <div className="bg-white dark:bg-slate-900 p-7 sm:p-9 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-6">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#462371] dark:text-purple-300 uppercase tracking-wider block">
                  {text.portalLabel}
                </span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {text.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {text.apiDescription} <strong>api.gloriafinance.com.br</strong>
              </p>
            </div>

            {/* Error Feedback */}
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2.5 animate-shake">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span className="leading-snug">{errorMessage}</span>
              </div>
            )}

            {/* Success Feedback */}
            {loginFeedback && (
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200 text-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-snug">{loginFeedback}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {text.email} <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={text.emailPlaceholder}
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#462371] focus:bg-white dark:focus:bg-slate-850 transition-colors"
                  />
                </div>
              </div>

              {/* Password Input with eye toggle */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {text.password} <span className="text-rose-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsForgotModalOpen(true)}
                    className="text-[11px] font-semibold text-[#462371] dark:text-purple-300 hover:underline"
                  >
                    {text.forgotPassword}
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={text.passwordPlaceholder}
                    className="w-full pl-10 pr-10 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#462371] focus:bg-white dark:focus:bg-slate-850 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                    title={showPassword ? text.hidePassword : text.showPassword}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl bg-[#462371] hover:bg-[#321856] active:bg-[#321856] text-white text-xs font-bold shadow-lg shadow-purple-950/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>{text.submitting}</span>
                  </div>
                ) : (
                  <>
                    <span>{text.submit}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

          </div>

          {/* Footer information & Copyright / Developer CNPJ */}
          <div className="text-center space-y-2 text-xs text-slate-400 dark:text-slate-500">
            <p>
              {text.contactPrompt}{' '}
              <button
                type="button"
                onClick={() => setIsForgotModalOpen(true)}
                className="font-bold text-[#462371] dark:text-purple-300 hover:underline"
              >
                {text.contactAdministrator}
              </button>
            </p>
            <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 space-y-0.5">
              <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                {text.copyright} © {new Date().getFullYear()} · {text.developedBy} CNPJ: 43.716.343/0001-60
              </p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">
                {text.rightsReserved}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password / Support Modal */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 text-xs animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#462371] dark:text-purple-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {text.recoveryTitle}
                </h3>
              </div>
              <button
                onClick={() => setIsForgotModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-slate-600 dark:text-slate-300">
              <p>
                {text.recoveryInstructions}{' '}<code>/api/v1/user/recovery-password</code>{' '}{text.recoveryInstructionsSuffix}
              </p>

              <p className="rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-800 p-3.5 text-[11px] text-purple-900 dark:text-purple-200">
                {text.recoveryHelp}
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsForgotModalOpen(false)}
                className="px-4 py-2 bg-[#462371] hover:bg-[#321856] text-white rounded-xl font-bold text-xs transition-colors"
              >
                {text.understood}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
