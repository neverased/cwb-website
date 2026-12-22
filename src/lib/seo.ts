import type { Metadata } from "next";

export const SITE_URL = "https://wojciechbajer.com";
export const SITE_NAME = "Wojciech Bajer";
export const DEFAULT_TITLE =
  "Wojciech Bajer | Technical Audits, QA Automation, DevOps & AI";
export const DEFAULT_DESCRIPTION =
  "Independent Technical Lead helping companies audit technology, automate testing, improve software delivery and build reliable AI systems.";
export const PROFILE_TITLE =
  "Wojciech Bajer | Technical Lead & QA Automation Architect";
export const PROFILE_DESCRIPTION =
  "Explore my work leading QA teams, building deployment pipelines and taking an AI product from concept to production.";
export const SERVICES_TITLE = "Technical Consulting Services | Wojciech Bajer";
export const SERVICES_DESCRIPTION =
  "Compare technology and process audits, QA automation, CI/CD and AI evaluation. Choose a review, hands-on implementation or ongoing technical leadership.";
export const PROCESS_TITLE = "How a Technical Review Works | Wojciech Bajer";
export const PROCESS_DESCRIPTION =
  "See how I assess a system, agree on priorities and hand over findings your team can use, from a risk register to an architecture map.";
export const CONTACT_TITLE = "Contact Wojciech Bajer About Your Project";
export const CONTACT_DESCRIPTION =
  "Email me directly or send a short brief. Tell me what you want to achieve, where you’re stuck and any deadlines you need to meet.";

export const PERSON_NAME = "Wojciech Bajer";
export const CONTACT_EMAIL = "mail@wojciechbajer.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/wojciech-bajer/";
export const PROFILE_PATH = "/profile/";
// Only successful public pages opt in. Next.js supplies noindex for notFound().
export const PUBLIC_ROBOTS = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
} satisfies Metadata["robots"];

export const DEFAULT_KEYWORDS = [
  "Wojciech Bajer",
  "technical audits",
  "QA automation",
  "Playwright",
  "TypeScript",
  "DevOps",
  "CI/CD",
  "observability",
  "AI engineering",
  "RAG evaluation",
  "technical leadership",
] as const;

const hasFileExtension = (path: string) => /\.[a-z0-9]+$/i.test(path);

export const normalizePath = (path: string) => {
  if (path === "/" || path === "") {
    return "/";
  }

  if (path.includes("#") || path.includes("?")) {
    const url = new URL(path, SITE_URL);
    const pathname = hasFileExtension(url.pathname)
      ? url.pathname
      : url.pathname.endsWith("/")
        ? url.pathname
        : `${url.pathname}/`;

    return `${pathname}${url.search}${url.hash}`;
  }

  if (hasFileExtension(path)) {
    return path;
  }

  return path.endsWith("/") ? path : `${path}/`;
};

export const absoluteUrl = (path = "/") => {
  if (/^https?:\/\//.test(path)) {
    return path;
  }

  if (path.startsWith("#")) {
    return new URL(path, SITE_URL).toString();
  }

  const url = new URL(SITE_URL);
  const normalizedPath = normalizePath(path);

  if (normalizedPath.includes("#") || normalizedPath.includes("?")) {
    const resolved = new URL(normalizedPath, SITE_URL);

    return resolved.toString();
  }

  url.pathname = normalizedPath;

  return url.toString();
};

export const PERSON_ID = absoluteUrl(`${PROFILE_PATH}#person`);
export const WEBSITE_ID = absoluteUrl("/#website");

export const openGraphImagePath = (path = "/") => {
  const normalizedPath = normalizePath(new URL(path, SITE_URL).pathname);
  const service = normalizedPath.match(/^\/services\/([a-z0-9-]+)\/$/);
  if (service) return `/og/${service[1]}.png`;

  return normalizedPath === "/"
    ? "/opengraph-image"
    : `${normalizedPath}opengraph-image`;
};

interface MetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  imagePath?: string;
}

export const buildMetadata = ({
  title,
  description,
  path,
  keywords = [],
  imagePath,
}: MetadataOptions): Metadata => {
  const canonical = absoluteUrl(path);
  const ogImage = absoluteUrl(imagePath ?? openGraphImagePath(path));

  return {
    title,
    description,
    robots: PUBLIC_ROBOTS,
    keywords: [...DEFAULT_KEYWORDS, ...keywords],
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
};

type JsonLdNode = Record<string, unknown>;

interface BreadcrumbItem {
  name: string;
  path: string;
}

export const buildJsonLdGraph = (nodes: JsonLdNode[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});

export const buildBreadcrumbJsonLd = (items: BreadcrumbItem[]) => ({
  "@type": "BreadcrumbList",
  "@id": absoluteUrl(`${items[items.length - 1]?.path ?? "/"}#breadcrumb`),
  itemListElement: items.map(({ name, path }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: absoluteUrl(path),
  })),
});

interface WebPageNodeOptions {
  type?: string;
  name: string;
  description: string;
  path: string;
  breadcrumbId?: string;
  about?: JsonLdNode[];
  mainEntity?: JsonLdNode;
  imagePath?: string;
}

export const buildWebPageNode = ({
  type = "WebPage",
  name,
  description,
  path,
  breadcrumbId,
  about,
  mainEntity,
  imagePath,
}: WebPageNodeOptions) => ({
  "@type": type,
  "@id": absoluteUrl(`${path}#webpage`),
  url: absoluteUrl(path),
  name,
  description,
  inLanguage: "en",
  isPartOf: {
    "@id": WEBSITE_ID,
  },
  breadcrumb: breadcrumbId
    ? {
        "@id": breadcrumbId,
      }
    : undefined,
  about,
  mainEntity,
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: absoluteUrl(imagePath ?? openGraphImagePath(path)),
  },
});

export const personGraphNode = {
  "@id": PERSON_ID,
  "@type": "Person",
  name: PERSON_NAME,
  url: absoluteUrl(PROFILE_PATH),
  email: `mailto:${CONTACT_EMAIL}`,
  jobTitle: "Technical Lead & QA Automation Architect",
  sameAs: [LINKEDIN_URL],
  description: DEFAULT_DESCRIPTION,
  image: absoluteUrl("/brand/wojciech-bajer.jpg"),
  knowsAbout: [
    "Technology and process audits",
    "Test automation with Playwright and TypeScript",
    "DevOps and CI/CD",
    "Observability",
    "AI agents and RAG evaluation",
    "Software architecture",
    "Technical leadership",
  ],
};

export const websiteGraphNode = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: absoluteUrl("/"),
  description: DEFAULT_DESCRIPTION,
  inLanguage: "en",
  publisher: {
    "@id": PERSON_ID,
  },
};
