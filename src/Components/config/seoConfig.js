
// SITE CONFIGURATION

export const SITE_CONFIG = {
  name: "ViGASI",
  legalName: "ViGASI Technology Private Limited",
  tagline: "Super Intelligence · Visionary Growth · Technology Driven Future",
  foundingDate: "2020",
  
  // URLs
  baseUrl: "https://www.vigasi.com",
  logoUrl: "https://www.vigasi.com/logo.png",
  ogImageUrl: "https://www.vigasi.com/og-image.jpg",
  
  // Contact Information 
  email: "contact@vigasi.com",
  phone: "+91-9876543210",   // ← Replace with your real number
  supportEmail: "support@vigasi.com",
  salesEmail: "sales@vigasi.com"
};


// GEOGRAPHIC INFORMATION

export const GEO_CONFIG = {
  country: "India",
  countryCode: "IN",
  region: "Telangana",
  regionCode: "TG",
  city: "Hyderabad",
  
  latitude: "17.3850",
  longitude: "78.4867",
  
  geoRegion: "IN-TG",
  geoPosition: "17.3850;78.4867",
  icbm: "17.3850, 78.4867",
  
  address: {
    streetAddress: "Financial District",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500032",
    addressCountry: "IN"
  }
};


// SEO KEYWORDS

export const SEO_KEYWORDS = {
  primary: [
    "AI platform",
    "intelligent finance",
    "enterprise technology",
    "AI solutions"
  ],
  products: [
    "AI chatbot",
    "AI assistant",
    "fintech AI solutions",
    "enterprise AI platform"
  ],
  use_cases: [
    "AI for business",
    "enterprise automation solutions"
  ],
  industry: [
    "enterprise AI technology company",
    "AI-powered finance platform"
  ],
  all: function () {
    return [
      ...this.primary,
      ...this.products,
      ...this.use_cases,
      ...this.industry
    ].join(", ");
  }
};


// PAGE SEO

export const PAGE_SEO = {
  home: {
    title: "ViGASI | AI Platform for Intelligent Finance",
    description: "AI-powered enterprise platform delivering intelligent finance solutions.",
    path: "/",
    keywords: SEO_KEYWORDS.all()
  },
  about: {
    title: "About ViGASI",
    description: "Learn about ViGASI AI solutions.",
    path: "/about",
    keywords: "about vigasi, ai company"
  },
  contact: {
    title: "Contact ViGASI",
    description: "Get in touch with our team.",
    path: "/contact",
    keywords: "contact vigasi"
  },
  testimonials: {
    title: "VIGASI — Trusted by Global Enterprises | Testimonials",
    description: "Discover how leading enterprises across Finance, IT, Medical, and Semiconductor industries trust VIGASI to power their most critical operations.",
    path: "/testimonials",
    keywords: "vigasi testimonials, enterprise reviews, client success stories"
  }
};


// SOCIAL LINKS

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/vigasi",
  twitter: "https://twitter.com/vigasi",
  github: "https://github.com/vigasi"
};

// SCHEMA GENERATORS

export const getOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.legalName,
  url: SITE_CONFIG.baseUrl,
  logo: SITE_CONFIG.logoUrl,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE_CONFIG.phone,
    contactType: "customer service",
    email: SITE_CONFIG.email
  }
});


// UTILITIES

export const getFullUrl = (path = "/") =>
  `${SITE_CONFIG.baseUrl}${path}`;

export const getPageSEO = (pageName) => {
  const page = PAGE_SEO[pageName] || PAGE_SEO.home;
  return {
    ...page,
    url: getFullUrl(page.path),
    image: SITE_CONFIG.ogImageUrl
  };
};

export const generateMetaTags = (pageName) => {
  const seo = getPageSEO(pageName);

  return {
    title: seo.title,
    meta: [
      { name: "description", content: seo.description },
      { name: "keywords", content: seo.keywords },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:url", content: seo.url },
      { property: "og:image", content: seo.image }
    ]
  };
};