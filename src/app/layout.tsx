import type { Metadata, Viewport } from "next";
import { Inter, Yeseva_One, Noto_Serif_Tamil } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/BottomNav";
import { FloatingActions } from "@/components/FloatingActions";
import { MILL } from "@/lib/mill-config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const yeseva = Yeseva_One({ weight: "400", subsets: ["latin"], variable: "--font-yeseva" });
const tamil = Noto_Serif_Tamil({ subsets: ["tamil"], variable: "--font-tamil" });

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: `${MILL.fullName} — Pure rice. Honest consistency. | Ship worldwide from Vellalur`,
  description:
    "Kannan Rice Mill, Vellalur — stone-milled traditional rice. Order for home or send to family in Dubai, Singapore, Chennai & worldwide. Call 7339604011.",
  icons: {
    icon: [{ url: "/images/logo-seal.png", type: "image/png" }],
    apple: "/images/logo-seal.png",
    shortcut: "/images/logo-seal.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#2F6B3A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${yeseva.variable} ${tamil.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#FAF6EB] pb-16 font-sans antialiased md:pb-0">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingActions />
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}
