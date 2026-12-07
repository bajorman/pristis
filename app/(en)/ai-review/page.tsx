import type { Metadata } from "next";
import ReviewPage from "../../components/ReviewPage";
import { en } from "../../content/en";
import { asset, site } from "../../site";

// The AI system review page in English. The Polish one is app/(pl)/pl/przeglad-ai.
export const metadata: Metadata = {
  title: en.review.meta.title,
  description: en.review.meta.description,
  alternates: { canonical: "/ai-review/", languages: { en: "/ai-review/", pl: "/pl/przeglad-ai/" } },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: en.meta.ogLocale,
    title: en.review.meta.ogTitle,
    description: en.review.meta.description,
    url: "/ai-review/",
    images: asset("/images/og-ai-review.jpg"),
  },
};

export default function AiReview() {
  return <ReviewPage t={en} />;
}
