import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  alternates: { canonical: "https://gitrecap.aprameyakannan.com/" },
  title: "GitRecap - GitHub Analytics",
  description: "Analyze GitHub profiles and get insights about developer activity",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "GitRecap",
              url: "https://gitrecap.aprameyakannan.com/",
              description:
                "Explore public GitHub profiles and developer activity.",
            }),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
