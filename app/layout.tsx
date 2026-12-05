import type { Metadata, Viewport } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const SITE = "https://www.kongua2technologies.com";

const DESC = "Kongu A2 Technologies, Coimbatore — AI, Machine Learning, Data Science, Generative AI, LLM and Cloud training, industry-oriented internships, college workshops, corporate AI training and AI solutions.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Kongu A2 Technologies — AI Training, Internships & Solutions in Coimbatore", template: "%s · Kongu A2 Technologies" },
  description: DESC,
  keywords: ["AI Training in Coimbatore", "Artificial Intelligence Internship", "Machine Learning Internship", "Data Science Training", "Generative AI Training", "LLM Training", "Python Training", "Cloud Computing Training", "College AI Workshops", "Corporate AI Training", "AI Training in Tamil Nadu", "Online AI Internships in India", "Kongu A2 Technologies"],
  applicationName: "Kongu A2 Technologies",
  openGraph: { type: "website", url: SITE, siteName: "Kongu A2 Technologies", title: "Kongu A2 Technologies — Building the Future with Artificial Intelligence", description: DESC, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Kongu A2 Technologies", description: "Building the Future with Artificial Intelligence." },
  robots: { index: true, follow: true },
  verification: { other: { "msvalidate.01": "EE0D6CA8B4144AFF06FF65CA82F950B4" } },
};

const ORG = {
  "@context": "https://schema.org", "@type": "Organization", name: "Kongu A2 Technologies", url: SITE, logo: `${SITE}/icon.svg`,
  email: "abhisekmurugesan@gmail.com", telephone: "+91-9514524599",
  address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  description: DESC, sameAs: ["https://github.com/abhisek8113", "https://www.kongubrilliance.com"],
  alternateName: ["Kongu A2", "KA2 Technologies", "Kongu A2 Tech"], areaServed: ["Coimbatore", "Tamil Nadu", "India"],
  founder: { "@type": "Person", name: "Abhisek M", jobTitle: "Founder & Lead Trainer", alumniOf: "PSG College of Arts and Science", description: "Data Science trainer with 6+ years of experience; trained 2000+ students and 200+ corporate employees." },
  employee: [{ "@type": "Person", name: "Abhisek M", jobTitle: "Founder & Lead Trainer" }, { "@type": "Person", name: "Aswini", jobTitle: "Co-Founder & Aptitude Trainer" }],
  knowsAbout: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Generative AI", "Large Language Models", "Agentic AI", "NLP", "Computer Vision", "Data Science", "Cloud Computing", "MLOps", "Power BI", "Aptitude Training"],
};
const SITE_LD = { "@context": "https://schema.org", "@type": "WebSite", name: "Kongu A2 Technologies", alternateName: "Kongu A2", url: SITE };
const GA = process.env.NEXT_PUBLIC_GA_ID;

export const viewport: Viewport = { themeColor: "#070B18", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Sora:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_LD) }} />
        {GA && <><script async src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} /><script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}');` }} /></>}
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-madder focus:px-4 focus:py-2">Skip to content</a>
        <Nav />
        <main id="main" className="flex-1 pt-[68px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
