import type { Metadata } from "next";
import Link from "next/link";
import { DM_Sans, Oxanium, Space_Mono } from "next/font/google";
import Header from "../components/Header";
import SiteImage from "../components/SiteImage";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const displayFont = Oxanium({ subsets: ["latin"], weight: "variable", variable: "--font-display" });
const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-space-mono" });

export const metadata: Metadata = {
  title: "RonkeMoon - One Universe. Infinite Possibilities.",
  description:
    "Explore the RonkVerse. An evolving digital universe connecting entertainment, innovation, and community.",
};

function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <Link className="brand" href="/">
          <SiteImage className="brand-logo" src="/images/hjklogo.png" alt="RonkeMoon" width="2172" height="724" />
        </Link>
        <p>One Universe.<br />Infinite Possibilities.</p>
        <div>
          <span className="eyebrow">EXPLORE THE UNKNOWN</span>
          <Link href="/explore/ronkverse">The RonkVerse &gt;</Link>
          <Link href="/explore/roadmap">Our roadmap &gt;</Link>
          <Link href="/community">Community &gt;</Link>
        </div>
        <div>
          <span className="eyebrow">BUILD WITH US</span>
          <Link href="/transparency/investors">Investor inquiries &gt;</Link>
          <Link href="/transparency/holdings">Team holdings &gt;</Link>
          <Link href="/transparency/notices">Legal &amp; notices &gt;</Link>
          <a href="https://discord.gg/RVy35mGncY" target="_blank" rel="noopener noreferrer">Join our Discord &gt;</a>
          <a href="https://x.com/ronkemoon" target="_blank" rel="noopener noreferrer">Official X &gt;</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>(c) 2026 RonkeMoon. All rights reserved.</span>
        <span>IN RONKE WE TRUST. <i className="status-dot" /></span>
        <span>RonkVerse for Life.</span>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${displayFont.variable} ${spaceMono.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
