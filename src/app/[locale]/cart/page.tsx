"use client";

import { useTranslations } from "next-intl";

export default function CartPage() {
  const t = useTranslations();

  return <div>{t("emptyCart")}</div>;
}
