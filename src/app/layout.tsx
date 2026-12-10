import type { Metadata } from "next";
import "@/app/globals.css";
import "@/app/patient-discovery.css";
import SmoothScroll from "@/components/SmoothScroll";
import localFont from "next/font/local";

const fontUrbanist = localFont({
  src: "./fonts/Urbanist-Variable.ttf",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const sharePreview = {
  title: "Viruj Health | From search to check-in",
  description:
    "Find doctors in Noida, Greater Noida, and Ghaziabad. Request a visit online and check when it’s confirmed.",
  images: [
    {
      url: "/share-card.jpg",
      width: 1200,
      height: 630,
      alt: "Viruj Health. From search to check-in. The Viruj doctor directory and the Viruj ERP appointment inbox, shown with sample data.",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.virujhealth.com"
  ),
  title: {
    default: "Viruj Health | Healthcare Platform for Patients & Providers",
    template: "%s | Viruj Health",
  },
  description:
    "Find doctors and request clinic visits in Noida, Greater Noida, and Ghaziabad with Viruj Health. Open the patient web app on your phone.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    ...sharePreview,
    url: "/",
    siteName: "Viruj Health",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    ...sharePreview,
    card: "summary_large_image",
  },
  icons: {
    icon: "/brand/logo.png",
    shortcut: "/brand/logo.png",
    apple: "/brand/logo.png",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontUrbanist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('viruj-theme');document.documentElement.dataset.theme=t==='dark'||t==='light'?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){document.documentElement.dataset.theme='light'}})()` }} />
      </head>
      <body suppressHydrationWarning>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
