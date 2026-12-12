import "@/styles/globals.css";

import type { Metadata } from "next";
import { Montserrat } from "next/font/google";

import Providers from "@/components/main/providers";
import Footer from "@/components/ui/footer";
import Navbar from "@/components/ui/Navbar";

export const metadata: Metadata = {
  title: "Electrify Everything WA",
  description: "Home Page",
};

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} font-montserrat`}>
      <body>
        <main>
          <Providers>
            <Navbar />
            {children}
            <Footer />
          </Providers>
        </main>
      </body>
    </html>
  );
}
