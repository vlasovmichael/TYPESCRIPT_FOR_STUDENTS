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
