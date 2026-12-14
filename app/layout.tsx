import type { Metadata } from "next";
import { Space_Grotesk, DM_Mono } from "next/font/google";
import "./globals.css";
import { Cursor, SiteFooter, SiteHeader } from "@/components/site-chrome";
import SiteMotion from "@/components/site-motion";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "UBConcept",
  "url": "https://ubconcept.vercel.app",
  "description": "UBConcept combines AI automation, modern data engineering, and custom software development to solve complex business challenges.",
  "founder": [
    {
      "@type": "Person",
      "name": "Amit Upadhyay"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "UBConcept Office",
    "addressLocality": "Ahmedabad",
    "addressRegion": "Gujarat",
    "postalCode": "380001",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://www.linkedin.com/company/ubconcept/",
    "https://github.com/ubconcept",
    "https://twitter.com/ubconcept"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-8511546616",
    "contactType": "Customer Service",
    "email": "info.ubconcept@gmail.com",
    "areaServed": ["IN", "US", "UK", "CA"]
  }
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://ubconcept.vercel.app/#localbusiness",
  "name": "UBConcept",
  "url": "https://ubconcept.vercel.app",
  "telephone": "+91-8511546616",
  "priceRange": "$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "UBConcept Office",
    "addressLocality": "Ahmedabad",
    "addressRegion": "Gujarat",
    "postalCode": "380001",
    "addressCountry": "IN"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "10:00",
    "closes": "19:00"
  },
  "sameAs": [
    "https://www.linkedin.com/company/ubconcept/",
    "https://github.com/ubconcept",
    "https://twitter.com/ubconcept"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-8511546616",
    "contactType": "Customer Service",
    "email": "info.ubconcept@gmail.com",
    "areaServed": ["IN", "US", "UK", "CA", "DE", "FR"]
  }
};

export const metadata: Metadata = {
  title: "UBConcept | AI Powered Web and Mobile App Development Agency",
  description:
    "UBConcept combines AI automation, modern data engineering, and custom software development to solve complex business challenges. Contact us to know more.",
  alternates: {
    canonical: { url: "https://ubconcept.vercel.app", title: "UBConcept" },
    languages: {
      "en-US": "https://ubconcept.vercel.app/en-US",
      "x-default": "https://ubconcept.vercel.app"
    }
  },
  keywords: [
    "web development",
    "mobile app development",
    "SaaS development",
    "AI automation",
    "data engineering",
    "custom software",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
  ],
  category: "technology",
  authors: [{ name: "UBConcept" }],
  publisher: "UBConcept",
  openGraph: {
    title: "UBConcept | AI Powered Web and Mobile App Development Agency",
    description: "UBConcept combines AI automation, modern data engineering, and custom software development to solve complex business challenges. Contact us to know more.",
    url: "https://ubconcept.vercel.app",
    type: "website",
    images: [{ url: "https://ubconcept.vercel.app/og.png", width: 800, height: 600 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "UBConcept | AI Powered Web and Mobile App Development Agency",
    description: "UBConcept combines AI automation, modern data engineering, and custom software development to solve complex business challenges. Contact us to know more.",
    creator: "@ubconcept",
    images: ["https://ubconcept.vercel.app/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "script:ld+json": [
      JSON.stringify(organizationSchema),
      JSON.stringify(localBusinessSchema)
    ]
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmMono.variable}`}
    >
      <body>
      
          <SiteMotion>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Cursor />

      <SiteHeader />

      <main id="main">
        {children}
      </main>
              <SiteFooter />
    </SiteMotion>
        </body>
    </html>
  );
}
