import { Suspense } from "react";
import type { Metadata } from "next";
import { Roboto, Rosarivo } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileCallBar, WhatsAppButton } from "@/components/contact-actions";
import { AnalyticsBeacon } from "@/components/analytics-beacon";
import { getCachedContent as getContent } from "@/lib/content/store";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const rosarivo = Rosarivo({
  variable: "--font-rosarivo",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sri Gurukula International Residential School | Davangere",
    template: "%s | Sri Gurukula International Residential School",
  },
  description:
    "A co-educational day and residential school in Davangere, Karnataka for ages 5 to 18. CBSE affiliated (No. 831045), established 2008, with a 1:15 teacher-student ratio, IIT/NEET foundation, 10+ sports and a values-led gurukula life.",
  metadataBase: new URL("https://srigurukulainternationalresidentialschool.com"),
  openGraph: {
    type: "website",
    siteName: "Sri Gurukula International Residential School",
    title: "Sri Gurukula International Residential School | Davangere",
    description:
      "A co-educational day and residential school in Davangere, Karnataka for ages 5 to 18. CBSE affiliated (No. 831045), established 2008.",
    images: [{ url: "/images/hero-campus.png", width: 1366, height: 693, alt: "Sri Gurukula International Residential School campus" }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Gurukula International Residential School | Davangere",
    description:
      "A co-educational day and residential school in Davangere, Karnataka for ages 5 to 18. CBSE affiliated (No. 831045), established 2008.",
    images: ["/images/hero-campus.png"],
  },
};

export const viewport = {
  themeColor: "#6e1d2e",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { content } = await getContent();
  const schoolSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: content.school.name,
    url: "https://srigurukulainternationalresidentialschool.com",
    email: content.school.email,
    telephone: content.school.phones[0],
    foundingDate: String(content.school.established),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lokikere Main Road, Thurchaghatta Village",
      addressLocality: "Davangere",
      postalCode: "577002",
      addressCountry: "IN",
    },
    sameAs: [content.school.socials.facebook, content.school.socials.instagram].filter(Boolean),
  };

  return (
    <html
      lang="en"
      className={`${roboto.variable} ${rosarivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <Header contact={{ phones: content.school.phones, email: content.school.email }} />
        <main id="main" className="flex-1">{children}</main>
        <Footer school={content.school} />
        <div className="h-14 bg-forest lg:hidden" aria-hidden="true" />
        <WhatsAppButton number={content.school.whatsapp ?? ""} />
        <MobileCallBar phone={content.school.phones[0] ?? ""} />
        <Suspense fallback={null}><AnalyticsBeacon /></Suspense>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolSchema) }}
        />
      </body>
    </html>
  );
}
