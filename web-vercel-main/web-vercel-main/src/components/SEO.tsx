import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  structuredData?: object | object[];
  canonical?: string;
}

const defaultTitle = "AI Bootcamp India | Hands-on Training | neominds TechHub";
const defaultDescription = "India's first AI bootcamp with hands-on training using real client projects. 73% placement rate. Learn AI, ML, Data Science with industry experts.";
const defaultKeywords = "AI bootcamp India, hands-on AI training, real client projects, AI courses Hyderabad, machine learning bootcamp, neominds TechHub, data science course, AI engineer training";
const defaultImage = "https://neomindstechhub.com/images/neominds-logo.png";
const baseUrl = "https://neomindstechhub.com";

export default function SEO({
  title,
  description = defaultDescription,
  keywords = defaultKeywords,
  image = defaultImage,
  url,
  type = "website",
  structuredData,
  canonical,
}: SEOProps) {
  const fullTitle = title ? title : defaultTitle;
  const fullUrl = url ? `${baseUrl}${url}` : baseUrl;
  const fullImage = image.startsWith("http") ? image : `${baseUrl}${image}`;
  const canonicalUrl = canonical ? `${baseUrl}${canonical}` : fullUrl;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="neominds TechHub" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:image:secure_url" content={fullImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="neominds TechHub - India's First AI-Focused Bootcamp" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image:alt" content="neominds TechHub Logo - India's First AI-Focused Bootcamp" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />
      <meta name="twitter:image:alt" content={fullTitle} />
      <meta name="twitter:creator" content="@neominds90" />
      <meta name="twitter:site" content="@neominds90" />

      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#FF6B35" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content="neominds TechHub" />
      
      {/* Advanced SEO Meta Tags */}
      <meta name="geo.region" content="IN-TG" />
      <meta name="geo.placename" content="Hyderabad" />
      <meta name="geo.position" content="17.3850;78.4747" />
      <meta name="ICBM" content="17.3850, 78.4747" />
      <meta name="DC.title" content={fullTitle} />
      <meta name="DC.creator" content="neominds TechHub" />
      <meta name="DC.subject" content={keywords} />
      <meta name="DC.description" content={description} />
      <meta name="DC.publisher" content="neominds TechHub" />
      <meta name="DC.contributor" content="neominds TechHub" />
      <meta name="DC.date" content={new Date().toISOString()} />
      <meta name="DC.type" content={type} />
      <meta name="DC.format" content="text/html" />
      <meta name="DC.identifier" content={fullUrl} />
      <meta name="DC.language" content="en-IN" />
      <meta name="DC.coverage" content="India" />
      <meta name="DC.rights" content="Copyright neominds TechHub" />
      
      {/* Performance Hints */}
      <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      
      {/* Additional Open Graph Tags */}
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:updated_time" content={new Date().toISOString()} />

      {/* Structured Data */}
      {structuredData && (
        <>
          {Array.isArray(structuredData) ? (
            structuredData.map((schema, index) => (
              <script key={index} type="application/ld+json">
                {JSON.stringify(schema)}
              </script>
            ))
          ) : (
            <script type="application/ld+json">
              {JSON.stringify(structuredData)}
            </script>
          )}
        </>
      )}
    </Helmet>
  );
}

