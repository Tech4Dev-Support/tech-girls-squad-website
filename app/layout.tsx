import type { Metadata } from "next";
import { Fredoka, Manrope } from "next/font/google";
import "./globals.css";



const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"]
})


const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"]
})

const siteTitle = "Tech Girls Squad | STEM Stories for African Girls";
const siteDescription = "An advocacy book by Tech4Dev introducing girls across Africa to STEM through stories that build confidence and spark curiosity.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "https://techgirlssquad.tech4dev.com"),
  title: siteTitle,
  description: siteDescription,
  // The preview shown when the link is shared on WhatsApp, LinkedIn, X and similar
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "Tech Girls Squad",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tech Girls Squad: STEM stories for African girls, with the cover of Volume 1",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={` ${fredoka.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative ">
        {children}
      </body>
    </html>
  );
}
