import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Marfa Biryani | Authentic Dubai Biryani",
  description:
    "Experience Dubai's authentic biryani made with aromatic spices, fresh ingredients, and generations of culinary tradition.",
  openGraph: {
    title: "Marfa Biryani | Authentic Dubai Biryani",
    description:
      "Experience Dubai's authentic biryani made with aromatic spices, fresh ingredients, and generations of culinary tradition.",
    type: "website",
    locale: "en_US",
    siteName: "Marfa Biryani",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
