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
    title: "Viruj Health | Your care. All together.",
    description:
      "Find care, request a visit, and keep track. Viruj connects a patient app with a workspace for doctors, clinics, hospitals, and labs.",
    url: "/",
    siteName: "Viruj Health",
    locale: "en_IN",
    type: "website",
    images: [
      {
        // TODO: Ensure a 1200x630px Open Graph banner is placed at public/og-image.png
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Viruj Health | Connected Healthcare Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Viruj Health | Your care. All together.",
    description:
      "Find care, request a visit, and keep track. One connected healthcare platform.",
    images: ["/og-image.png"],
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
