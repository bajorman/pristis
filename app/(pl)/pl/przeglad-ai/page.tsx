import type { Metadata } from "next";
import ReviewPage from "../../../components/ReviewPage";
import { pl } from "../../../content/pl";
import { asset, site } from "../../../site";

// Strona przeglądu systemu AI po polsku. Wersja angielska: app/(en)/ai-review.
export const metadata: Metadata = {
  title: pl.review.meta.title,
  description: pl.review.meta.description,
  alternates: { canonical: "/pl/przeglad-ai/", languages: { en: "/ai-review/", pl: "/pl/przeglad-ai/" } },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: pl.meta.ogLocale,
    title: pl.review.meta.ogTitle,
    description: pl.review.meta.description,
    url: "/pl/przeglad-ai/",
    images: asset("/images/og-przeglad-ai.jpg"),
  },
};

export default function PrzegladAi() {
  return <ReviewPage t={pl} />;
}
