// Structured Data (JSON-LD) helpers for SEO

export const getOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "NeoMinds TechHub",
  "alternateName": [
    "NeoMinds TechHub",
    "neomindstechhub",
    "neomindstechhub.com",
    "NeoMinds TechHub Hyderabad",
    "neominds AI Bootcamp",
    "India's First AI-Focused Bootcamp",
    "Hands-on AI Training Hyderabad",
    "Real Client AI Projects"
  ],
  "@id": "https://neomindstechhub.com/#organization",
  "url": "https://neomindstechhub.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://neomindstechhub.com/images/neominds-logo.png",
    "width": 512,
    "height": 512,
    "caption": "NeoMinds TechHub Logo - India's First AI-Focused Bootcamp"
  },
  "image": {
    "@type": "ImageObject",
    "url": "https://neomindstechhub.com/images/neominds-logo.png",
    "width": 512,
    "height": 512
  },
  "description": "NeoMinds TechHub - India's First AI-Focused Bootcamp with hands-on training on AI using real client projects. Work with real clients, real deadlines, and real impact. Join 5000+ members building AI careers together. Build 200% skills.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Office Space No. 704, 7th Floor, 5-9-59 & 60, Moguls Court Building",
    "addressLocality": "Basheerbagh",
    "addressRegion": "Telangana",
    "postalCode": "500001",
    "addressCountry": "IN"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-95156-54804",
    "contactType": "Customer Service",
    "email": "support@neomindstechhub.com",
    "areaServed": "IN",
    "availableLanguage": ["English", "Hindi", "Telugu"]
  },
  "sameAs": [
    "https://www.linkedin.com/company/neomindstechhub/",
    "https://www.linkedin.com/in/shaik-asgar/",
    "https://www.linkedin.com/in/abdul-khadarrrrrr/",
    "https://www.linkedin.com/in/syeda-sidrah-fatima-017014235/",
    "https://www.instagram.com/neomindstechhub?igsh=eXl2MHJ6Zm0xdnJy&utm_source=qr",
    "https://x.com/neomindstechhub?s=21&t=HaLOiLRi2Pa_gMxFsf6nhQ",
    "https://www.facebook.com/share/1ZwEum2jis/?mibextid=wwXIfr",
    "https://wa.me/message/66JOVUC6IVP3G1"
  ],
  "founder": [
    {
      "@type": "Person",
      "name": "Shaik Ali Asgar",
      "jobTitle": "Founder & Lead AI Engineer",
      "sameAs": "https://www.linkedin.com/in/shaik-asgar/"
    },
    {
      "@type": "Person",
      "name": "Mohd Abdul Khadar",
      "jobTitle": "Co-Founder & AI Engineer",
      "sameAs": "https://www.linkedin.com/in/abdul-khadarrrrrr/"
    },
    {
      "@type": "Person",
      "name": "Syeda Sidrah Fatima",
      "jobTitle": "CEO & Growth Lead",
      "sameAs": "https://www.linkedin.com/in/syeda-sidrah-fatima-017014235/"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.5",
    "reviewCount": "5000"
  }
});

export const getCourseSchema = (course: {
  name: string;
  description: string;
  provider: string;
  courseCode?: string;
  educationalCredentialAwarded?: string;
  timeRequired?: string;
  offers?: {
    price: string;
    priceCurrency: string;
  };
}) => ({
  "@context": "https://schema.org",
  "@type": "Course",
  "name": course.name,
  "description": course.description,
  "provider": {
    "@type": "Organization",
    "name": course.provider,
    "sameAs": "https://neomindstechhub.com"
  },
  ...(course.courseCode && { "courseCode": course.courseCode }),
  ...(course.educationalCredentialAwarded && { "educationalCredentialAwarded": course.educationalCredentialAwarded }),
  ...(course.timeRequired && { "timeRequired": course.timeRequired }),
  ...(course.offers && {
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "category": "Flexible EMI & Scholarships Available"
    }
  })
});

export const getBreadcrumbSchema = (items: Array<{ name: string; url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": `https://neomindstechhub.com${item.url}`
  }))
});

export const getFAQSchema = (faqs: Array<{ question: string; answer: string }>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});

export const getLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "NeoMinds TechHub - India's First AI-Focused Bootcamp",
  "alternateName": [
    "NeoMinds TechHub",
    "neomindstechhub",
    "neomindstechhub.com",
    "NeoMinds TechHub Hyderabad",
    "Best AI Institute in Hyderabad",
    "Agentic AI Course Hyderabad Basheerbagh",
    "AI Training in Ameerpet Madhapur Hitec City",
    "India's First AI-Focused Bootcamp",
    "Hands-on AI Training Hyderabad",
    "Real Client AI Projects Hyderabad"
  ],
  "image": {
    "@type": "ImageObject",
    "url": "https://neomindstechhub.com/images/neominds-logo.png",
    "width": 512,
    "height": 512
  },
  "@id": "https://neomindstechhub.com/#localbusiness",
  "url": "https://neomindstechhub.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://neomindstechhub.com/images/neominds-logo.png",
    "width": 512,
    "height": 512
  },
  "telephone": "+91-95156-54804",
  "priceRange": "₹₹",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Office Space No. 704, 7th Floor, 5-9-59 & 60, Moguls Court Building",
    "addressLocality": "Basheerbagh",
    "addressRegion": "Telangana",
    "postalCode": "500001",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 17.3850,
    "longitude": 78.4747
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "10:00",
    "closes": "22:00"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.5",
    "reviewCount": "5000",
    "bestRating": "5",
    "worstRating": "1"
  }
});

export const getReviewSchema = (reviews: Array<{
  author: string;
  rating: number;
  reviewBody: string;
  datePublished?: string;
}>) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "NeoMinds TechHub",
  "url": "https://neomindstechhub.com",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.5",
    "reviewCount": reviews.length.toString(),
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": reviews.map(review => ({
    "@type": "Review",
    "author": {
      "@type": "Person",
      "name": review.author
    },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": review.rating.toString(),
      "bestRating": "5",
      "worstRating": "1"
    },
    "reviewBody": review.reviewBody,
    ...(review.datePublished && { "datePublished": review.datePublished })
  }))
});

export const getHowToSchema = (steps: Array<{ name: string; text: string }>) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Join NeoMinds TechHub",
  "description": "Step-by-step guide to join NeoMinds TechHub community",
  "step": steps.map((step, index) => ({
    "@type": "HowToStep",
    "position": index + 1,
    "name": step.name,
    "text": step.text
  }))
});

export const getVideoSchema = (video: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  contentUrl?: string;
  embedUrl?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": video.name,
  "description": video.description,
  "thumbnailUrl": video.thumbnailUrl,
  "uploadDate": video.uploadDate,
  ...(video.contentUrl && { "contentUrl": video.contentUrl }),
  ...(video.embedUrl && { "embedUrl": video.embedUrl })
});

export const getItemListSchema = (items: Array<{ name: string; description?: string }>) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    ...(item.description && { "description": item.description })
  }))
});

// WebSite Schema with SearchAction for Google Site Search
export const getWebSiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "NeoMinds TechHub - India's First AI-Focused Bootcamp",
  "alternateName": [
    "NeoMinds TechHub",
    "neomindstechhub",
    "neomindstechhub.com",
    "NeoMinds TechHub Hyderabad",
    "neominds AI Bootcamp",
    "India's First AI-Focused Bootcamp",
    "Hands-on AI Training Hyderabad",
    "Real Client AI Projects"
  ],
  "@id": "https://neomindstechhub.com/#website",
  "url": "https://neomindstechhub.com",
  "description": "NeoMinds TechHub - India's first AI-focused bootcamp with hands-on training on AI using real client projects. Work with real clients, real deadlines, and real impact. Build 200% skills.",
  "publisher": {
    "@type": "Organization",
    "@id": "https://neomindstechhub.com/#organization",
    "name": "NeoMinds TechHub",
    "logo": {
      "@type": "ImageObject",
      "url": "https://neomindstechhub.com/images/neominds-logo.png",
      "width": 512,
      "height": 512,
      "caption": "NeoMinds TechHub Logo"
    }
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://neomindstechhub.com/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  },
  "inLanguage": "en-IN",
  "copyrightYear": new Date().getFullYear(),
  "copyrightHolder": {
    "@type": "Organization",
    "name": "neominds TechHub"
  }
});

// Service Schema for services offered
export const getServiceSchema = (service: {
  name: string;
  description: string;
  provider: string;
  areaServed?: string;
  serviceType?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": service.name,
  "description": service.description,
  "provider": {
    "@type": "Organization",
    "name": service.provider,
    "url": "https://neomindstechhub.com"
  },
  ...(service.areaServed && { "areaServed": service.areaServed }),
  ...(service.serviceType && { "serviceType": service.serviceType })
});

// Article Schema for blog posts
export const getArticleSchema = (article: {
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  publisher?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": article.headline,
  "description": article.description,
  "image": article.image || "https://neomindstechhub.com/images/neominds-logo.png",
  "datePublished": article.datePublished,
  "dateModified": article.dateModified || article.datePublished,
  "author": {
    "@type": "Person",
    "name": article.author
  },
  "publisher": {
    "@type": "Organization",
    "name": article.publisher || "neominds TechHub",
    "logo": {
      "@type": "ImageObject",
      "url": "https://neomindstechhub.com/images/neominds-logo.png"
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://neomindstechhub.com/blog"
  }
});

// TrainingProgram Schema (more specific than Course)
export const getTrainingProgramSchema = (program: {
  name: string;
  description: string;
  provider: string;
  duration?: string;
  educationalCredentialAwarded?: string;
  offers?: {
    price: string;
    priceCurrency: string;
  };
}) => ({
  "@context": "https://schema.org",
  "@type": "TrainingProgram",
  "name": program.name,
  "description": program.description,
  "provider": {
    "@type": "Organization",
    "name": program.provider,
    "sameAs": "https://neomindstechhub.com"
  },
  ...(program.duration && { "timeRequired": program.duration }),
  ...(program.educationalCredentialAwarded && { 
    "educationalCredentialAwarded": program.educationalCredentialAwarded 
  }),
  ...(program.offers && {
    "offers": {
      "@type": "Offer",
      "price": program.offers.price,
      "priceCurrency": program.offers.priceCurrency,
      "availability": "https://schema.org/InStock"
    }
  })
});

