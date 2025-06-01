"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";

const languages = [
  { code: "en", label: "English" },
  { code: "pl", label: "Polish" },
];

export default function LanguageSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;

    const segments = pathname.split("/");
    segments[1] = nextLocale;
    const newPath = segments.join("/");

    router.replace(newPath);
  };

  return (
    <select
      value={locale}
      onChange={handleChange}
      className="border p-2 rounded"
    >
      {languages.map((lang) => (
        <option key={lang.code} value={lang.code}>
          {lang.label}
        </option>
      ))}
    </select>
  );
}
