import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
}

const DEFAULT_SEO = {
  title: "Umut Kütükalan | Yazılım Mühendisi",
  titleTemplate: "%s | Umut Kütükalan",
  description:
    "Yazılım geliştirme, web teknolojileri ve kişisel projeler portfolyosu.",
  siteUrl: "https://www.kutukalan.com",
  defaultOgImage: "https://www.kutukalan.com/og-image.png",
  twitterHandle: "@kutukalan",
};

export const SEO = ({
  title,
  description = DEFAULT_SEO.description,
  canonical,
  ogImage = DEFAULT_SEO.defaultOgImage,
  ogType = "website",
  noIndex = false,
}: SEOProps) => {
  // Başlık şablonu kontrolü (Eğer özel başlık verilmişse şablona oturtur, verilmemişse direkt ana başlığı basar)
  const pageTitle = title
    ? DEFAULT_SEO.titleTemplate.replace("%s", title)
    : DEFAULT_SEO.title;

  const currentCanonical = canonical
    ? `${DEFAULT_SEO.siteUrl}${canonical}`
    : DEFAULT_SEO.siteUrl;

  return (
    <Helmet>
      {/* Standart Meta Etiketleri */}
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={currentCanonical} />

      {/* İndeksleme Gizliliği (Arama motorlarına kısıtlama gereken sayfalar için) */}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph / Facebook / LinkedIn */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={currentCanonical} />
      <meta property="og:site_name" content="Umut Kütükalan" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={DEFAULT_SEO.twitterHandle} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
};
