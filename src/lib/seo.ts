/**
 * SEO Utilities for dynamic meta tag management
 */

interface SEOConfig {
  title: string;
  description: string;
  keywords?: string[];
  imageUrl?: string;
  imageAlt?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  author?: string;
  publishedDate?: string;
  updatedDate?: string;
  twitterHandle?: string;
}

const DEFAULT_CONFIG: Partial<SEOConfig> = {
  imageUrl: 'https://learning-hub-syed.web.app/og-image.png',
  imageAlt: 'Learning Hub Platform Preview',
  url: 'https://learning-hub-syed.web.app',
  type: 'website',
  twitterHandle: '@SyedLearning',
};

export function setSEOMeta(config: SEOConfig) {
  const finalConfig = { ...DEFAULT_CONFIG, ...config };

  // Update title
  document.title = finalConfig.title || 'GrowthSpace - Personal Learning Platform';

  // Helper to set or update meta tags
  const setMeta = (name: string, content: string, property?: boolean) => {
    let element = document.querySelector(
      property ? `meta[property="${name}"]` : `meta[name="${name}"]`
    );

    if (!element) {
      element = document.createElement('meta');
      if (property) {
        element.setAttribute('property', name);
      } else {
        element.setAttribute('name', name);
      }
      document.head.appendChild(element);
    }

    element.setAttribute('content', content);
  };

  // Basic meta tags
  setMeta('title', finalConfig.title!);
  setMeta('description', finalConfig.description!);
  if (finalConfig.keywords) {
    setMeta('keywords', finalConfig.keywords.join(', '));
  }

  // Open Graph tags
  setMeta('og:title', finalConfig.title!, true);
  setMeta('og:description', finalConfig.description!, true);
  setMeta('og:type', finalConfig.type || 'website', true);
  setMeta('og:url', finalConfig.url || DEFAULT_CONFIG.url!, true);
  setMeta('og:image', finalConfig.imageUrl || DEFAULT_CONFIG.imageUrl!, true);
  setMeta('og:image:alt', finalConfig.imageAlt || DEFAULT_CONFIG.imageAlt!, true);

  // Twitter tags
  setMeta('twitter:card', 'summary_large_image');
  setMeta('twitter:title', finalConfig.title!);
  setMeta('twitter:description', finalConfig.description!);
  setMeta('twitter:image', finalConfig.imageUrl || DEFAULT_CONFIG.imageUrl!);
  if (finalConfig.twitterHandle) {
    setMeta('twitter:creator', finalConfig.twitterHandle);
  }

  // Article meta (if applicable)
  if (finalConfig.type === 'article') {
    if (finalConfig.publishedDate) {
      setMeta('article:published_time', finalConfig.publishedDate);
    }
    if (finalConfig.updatedDate) {
      setMeta('article:modified_time', finalConfig.updatedDate);
    }
    if (finalConfig.author) {
      setMeta('article:author', finalConfig.author);
    }
  }
}

/**
 * Generate dynamic OG image URL with text
 */
export function generateOGImageUrl(title: string, subject?: string): string {
  const params = new URLSearchParams({
    title: title,
    subject: subject || 'Learning Hub',
  });

  // Using a placeholder for now - you can replace with actual image service
  // Options: Vercel OG Image API, Cloudinary, Firebase Cloud Functions, etc.
  return `https://learning-hub-syed.web.app/og-image.png`;
}

/**
 * Structured data for Schema.org
 */
export function setStructuredData(schema: Record<string, any>) {
  let script = document.querySelector('script[type="application/ld+json"]');

  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(schema);
}

/**
 * Course schema for SAP EWM course
 */
export function setSAPEWMCourseSchema() {
  setStructuredData({
    '@context': 'https://schema.org',
    '@type': 'Course',
    'name': 'SAP EWM - Warehouse Management Essentials',
    'description': 'Master SAP EWM with 420+ interactive flashcards covering warehouse management, inbound/outbound processes, and T-codes',
    'provider': {
      '@type': 'Organization',
      'name': 'Learning Hub',
      'url': 'https://learning-hub-syed.web.app'
    },
    'hasCourseInstance': {
      '@type': 'CourseInstance',
      'url': 'https://learning-hub-syed.web.app/app/flashcards/sap-ewm',
      'courseMode': 'Online',
      'duration': 'P8W'
    },
    'courseCode': 'SAP-EWM-001',
    'educationalLevel': 'Professional',
    'inLanguage': 'en'
  });
}

/**
 * Update canonical URL
 */
export function setCanonicalUrl(url: string) {
  let link = document.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }

  link.setAttribute('href', url);
}
