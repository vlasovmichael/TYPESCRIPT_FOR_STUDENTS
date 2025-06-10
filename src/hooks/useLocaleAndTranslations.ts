import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

export function useLocaleAndTranslations() {
  const params = useParams();
  const locale = typeof params?.locale === 'string' ? params.locale : 'en';
  const t = useTranslations();

  return { locale, t };
}
