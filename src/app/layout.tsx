import type { Metadata } from "next";
import { Public_Sans, Sora } from "next/font/google";
import "./globals.css";
import SiteNav from "@/components/site-nav";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import LayoutFooter from "@/components/layout-footer";
import FacebookPixel from "@/components/facebook-pixel";
import { PostHogProvider } from "@/components/posthog-provider";
import { headers } from "next/headers";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brokwise.com";
const DEFAULT_TITLE = "Brokwise — India's Verified Real Estate Broker Network";
const DEFAULT_DESCRIPTION =
  "Connect with Aadhaar & RERA-verified real estate brokers across India. Post live property requirements, access validated inventory, and close deals with 100% contact privacy.";

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  weight: ["300", "400", "500"],
});

// Display face for the new landing page (v2). Chunky geometric grotesque.
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Brokwise",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: "Brokwise",
  keywords: [
    "Brokwise",
    "real estate broker network India",
    "verified real estate brokers",
    "RERA verified brokers",
    "Aadhaar verified property brokers",
    "broker-to-broker property marketplace",
    "co-broking platform India",
    "real estate requirements India",
    "property listings for brokers",
  ],
  authors: [{ name: "Brokwise", url: SITE_URL }],
  creator: "Brokwise",
  publisher: "Brokwise",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Brokwise",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

// Read from env so the ID can be rotated without a code change.
// Falls back to the current container ID so existing deployments keep working.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-WWKVWDVS";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // middleware (src/middleware.ts) generates a fresh nonce per request and
  // forwards it on the x-nonce request header. We read it here and stamp it
  // onto every inline <Script> so the browser's CSP lets those scripts run.
  const nonce = headers().get("x-nonce") ?? undefined;

  return (
    <html lang="en">
      <body
        className={`${publicSans.variable} ${sora.variable} antialiased bg-background text-foreground overflow-x-hidden selection:bg-primary/10 font-sans`}
      >
        {/* GTM spec requires the noscript fallback as the very first child of <body> */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <Analytics />

        {/* Inline GTM loader — the nonce attribute lets the CSP trust this script */}
        <Script
          id="gtm-script"
          nonce={nonce}
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />

        <FacebookPixel nonce={nonce} />

        <PostHogProvider>
          <SiteNav />
          {children}
          <LayoutFooter />
        </PostHogProvider>
      </body>
    </html>
  );
}
