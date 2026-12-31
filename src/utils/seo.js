/**
 * SEO helper to manage page-specific metadata, self-referencing canonical tags,
 * and OpenGraph/Twitter cards in accordance with technical SEO standards.
 */

export const SEO_PAGES = {
  HOME: {
    title: 'JA Events Dubai | Competitions, Workshops & Corporate Events',
    description: 'Discover chess tournaments, creative workshops, competitions and corporate events in Dubai with JA Events. Explore our upcoming experiences.',
    canonical: 'https://www.eventswithja.com/',
    ogImage: 'https://www.eventswithja.com/JA%20events.jpeg',
    ogType: 'website',
    robots: 'index, follow'
  },
  UPCOMING: {
    title: 'NEXT GEN. NEXT LEVEL. | Youth Career Workshop Dubai | JA Events',
    description: 'Build career confidence with JA Events on 16 January 2027 at Al Twar Library, Dubai. Explore career options, interview skills and more. AED 95.',
    canonical: 'https://www.eventswithja.com/upcoming-events',
    ogImage: 'https://www.eventswithja.com/next-gen-next-level.png',
    ogType: 'website',
    robots: 'index, follow'
  },
  PRIVACY: {
    title: 'Privacy Policy | JA Events Dubai',
    description: 'Learn how JA Events handles personal information, protects visitor privacy and manages website data.',
    canonical: 'https://www.eventswithja.com/privacy',
    ogImage: 'https://www.eventswithja.com/JA%20events.jpeg',
    ogType: 'website',
    robots: 'index, follow'
  },
  NOT_FOUND: {
    title: 'Page Not Found | JA Events Dubai',
    description: 'The page you are looking for does not exist or has been moved.',
    canonical: 'https://www.eventswithja.com/',
    ogImage: 'https://www.eventswithja.com/JA%20events.jpeg',
    ogType: 'website',
    robots: 'noindex, follow'
  }
};

export function updateSEO(config = SEO_PAGES.HOME) {
  if (typeof document === 'undefined') return;

  const {
    title,
    description,
    canonical,
    ogImage,
    ogType = 'website',
    robots = 'index, follow'
  } = config;

  // 1. Update Title
  if (title) {
    document.title = title;
  }

  // Helper to get or create a meta tag
  const setMetaTag = (attribute, attrValue, content) => {
    if (!content) return;
    let element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attribute, attrValue);
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  // 2. Meta description, OG & Twitter descriptions
  if (description) {
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:description', description);
    setMetaTag('name', 'twitter:description', description);
  }

  // 3. OG & Twitter titles
  if (title) {
    setMetaTag('property', 'og:title', title);
    setMetaTag('name', 'twitter:title', title);
  }

  // 4. Self-referencing Canonical URL & OG URL (Ensures EXACTLY one canonical tag)
  if (canonical) {
    const existingCanonicals = document.querySelectorAll('link[rel="canonical"]');
    let canonicalTag;
    if (existingCanonicals.length > 0) {
      canonicalTag = existingCanonicals[0];
      // Remove any duplicate canonical tags to strictly maintain exactly one tag
      for (let i = 1; i < existingCanonicals.length; i++) {
        existingCanonicals[i].remove();
      }
    } else {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', canonical);
    setMetaTag('property', 'og:url', canonical);
  }

  // 5. OG & Twitter image
  if (ogImage) {
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('name', 'twitter:image', ogImage);
  }

  // 6. OG type
  setMetaTag('property', 'og:type', ogType);

  // 7. Robots directive (index, follow OR noindex, follow)
  setMetaTag('name', 'robots', robots);
}
