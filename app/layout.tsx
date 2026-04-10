import type { Metadata } from "next";
import { Merriweather, Lato } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Killeen Dental Health Center | Killeen, TX",
    template: "%s | Killeen Dental Health Center",
  },
  description:
    "Full-service dental care in Killeen, TX. Preventative, cosmetic, restorative & implant dentistry. Accepting most insurance. Call (254) 519-4700.",
  keywords: [
    "dentist killeen tx",
    "dental health killeen",
    "teeth cleaning killeen",
    "dental implants killeen",
    "cosmetic dentist killeen",
    "family dentist killeen texas",
  ],
  openGraph: {
    title: "Killeen Dental Health Center",
    description: "Your trusted dental home in Killeen, TX.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${merriweather.variable} ${lato.variable}`}>
      <body
        style={{ fontFamily: "var(--font-lato), sans-serif" }}
        className="min-h-screen flex flex-col"
      >
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
