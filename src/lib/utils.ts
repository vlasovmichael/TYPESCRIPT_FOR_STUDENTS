import { format } from 'date-fns';
import { enUS, pl } from 'date-fns/locale';
import { type Locale } from 'date-fns';

export function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ');
}

export const getSafeImageUrl = (url: string) => {
  return url
    .replace(/\.svg(\?.*)?$/, '.svg$1')
    .replace('placehold.co/', 'placehold.co/')
    .replace(/text=([^&]+)/, (_, text) => {
      return `text=${encodeURIComponent(decodeURIComponent(text).replace(/\s+/g, '+'))}`;
    })
    .replace('?', '.svg?');
};

type SupportedLocale = 'en' | 'pl';

const localeMap: Record<SupportedLocale, Locale> = {
  en: enUS,
  pl: pl,
};

export function formattedDate(dateString: string, localeCode: string) {
  const date = new Date(dateString);
  const safeLocale = localeMap[localeCode as 'en' | 'pl'] || enUS;

  return format(date, 'dd MMMM, yyyy', { locale: safeLocale });
}
