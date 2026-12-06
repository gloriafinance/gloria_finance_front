import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';
import { translations, normalizeLang, SupportedLang } from './translations';

export function useTranslation() {
  const authLang = useAuthStore((s) => s.lang);
  const churchLang = useGloriaStore((s) => s.church?.lang);
  const setAuthLang = useAuthStore((s) => s.setLanguage);

  const currentLang: SupportedLang = normalizeLang(authLang || churchLang || 'pt-BR');
  const t = translations[currentLang];

  const changeLanguage = (lang: SupportedLang) => {
    setAuthLang(lang);
  };

  return {
    t,
    currentLang,
    changeLanguage,
  };
}
