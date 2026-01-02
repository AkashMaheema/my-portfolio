import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Akash Maheema | Web Developer & Blockchain Enthusiast",
  description:
    "Akash Maheema is a web developer specializing in Next.js, React, and Blockchain/Web3 technologies.",
  keywords: [
    "web developer",
    "next.js developer",
    "react developer",
    "blockchain developer",
    "web3 developer",
    "solidity developer",
    "frontend developer portfolio",
  ],
  authors: [{ name: "Akash Maheema" }],
  creator: "Akash Maheema",
  openGraph: {
    title: "Akash Maheema | Web Developer & Blockchain Enthusiast",
    description:
      "Akash Maheema is a web developer specializing in Next.js, React, and Blockchain/Web3 technologies.",
    type: "website",
    url: "https://akash-portfolio.vercel.app",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Akash Maheema — Web Developer & Blockchain Enthusiast",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akash Maheema | Web Developer & Blockchain Enthusiast",
    description:
      "Akash Maheema is a web developer specializing in Next.js, React, and Blockchain/Web3 technologies.",
    images: ["/og-image.png"],
    creator: "@akash",
  },
  metadataBase:
    typeof window === "undefined"
      ? new URL("https://akash-portfolio.vercel.app")
      : undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Akash Maheema",
    jobTitle: "Web Developer",
    knowsAbout: ["Web Development", "Blockchain", "Web3", "Smart Contracts"],
    sameAs: ["https://github.com/akash", "https://www.linkedin.com/in/akash"],
  };

  return (
    <html lang="en" className="dark">
      <head>
        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <a href="#hero" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
