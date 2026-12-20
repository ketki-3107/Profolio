import type { Metadata, Viewport } from "next";
import { Caveat, Kalam, Cormorant_Garamond, Inter } from "next/font/google";
import { profile } from "@/data/content";
import DeskBackground from "@/components/DeskBackground";
import FireflyLayer from "@/components/FireflyLayer";
import NavBar from "@/components/NavBar";
import AudioProvider from "@/components/AudioProvider";
import AudioToggle from "@/components/AudioToggle";
import "./globals.css";

const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], display: "swap" });
const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: `${profile.name} | Night Diary`, template: `%s | ${profile.name}` },
  description: profile.bio,
};

export const viewport: Viewport = {
  themeColor: "#0b1020",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${caveat.variable} ${kalam.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body className="relative min-h-screen font-body antialiased">
        <AudioProvider>
          <DeskBackground />
          <FireflyLayer />
          <NavBar />
          <div className="relative z-10">{children}</div>
          <AudioToggle />
        </AudioProvider>
      </body>
    </html>
  );
}
