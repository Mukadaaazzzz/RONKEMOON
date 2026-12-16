import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import SiteImage from "../components/SiteImage";
import "./globals.css";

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
          <SiteImage className="brand-seal" width="34" height="34" src="/images/ronkemoon-seal.png" alt="" />
          <span className="brand-name">RONKEMOON</span>
        </Link>
        <p>One Universe.<br />Infinite Possibilities.</p>
        <div>
          <span className="eyebrow">EXPLORE THE UNKNOWN</span>
          <Link href="/ronkverse">The RonkVerse &gt;</Link>
          <Link href="/roadmap">Our roadmap &gt;</Link>
          <Link href="/community">Community &gt;</Link>
        </div>
        <div>
          <span className="eyebrow">BUILD WITH US</span>
          <Link href="/investors">Investor inquiries &gt;</Link>
          <Link href="/holdings">Team holdings &gt;</Link>
          <Link href="/notices">Legal &amp; notices &gt;</Link>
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
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
