import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

export function useLocaleAndTranslations(namespace?: string) {
  const params = useParams();
  const locale = typeof params?.locale === 'string' ? params.locale : 'en';
  const t = useTranslations(namespace);

  return { locale, t };
}
