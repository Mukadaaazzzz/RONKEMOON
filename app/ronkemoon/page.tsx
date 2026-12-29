import type { Metadata } from "next";
import Link from "next/link";
import SiteImage from "../../components/SiteImage";
import CopyableAddress from "../../components/CopyableAddress";

export const metadata: Metadata = {
  title: "$RONKEMOON | RonkeMoon",
  description:
    "Discover $RONKEMOON, the token connecting gaming, digital assets, economics, and the Ronkeverse.",
};

const donationAddress = "0xecb02b1f3befa81888630c8a59f81f9378bfc9ec";
const purchaseUrl = "https://ronkeverse.fun/?stack=v41&coin=0x837536a8ddb719b2b753bc773a1c367b3594b12c&g=1&s=xbr7d";
const chartUrl = "https://www.geckoterminal.com/ronin/pools/0x39d797e97f92da7fdd09df0960533460aa3bf186";

export default function RonkeMoonTokenPage() {
  return (
    <div className="token-page">
      <section className="token-hero">
        <div className="token-orbit-art" aria-hidden="true">
          <SiteImage className="token-feature-art" src="/images/New/file_000000008d1481fd8c61824dcf421a3a.png" alt="" />
        </div>
        <div className="token-hero-copy">
          <p className="eyebrow"><i className="status-dot" /> ONE SMALL STEP FOR RONKE. ONE GIANT LEAP FOR RONKE KIND.</p>
          <h1><span className="token-symbol">$</span>RONKEMOON</h1>
          <p className="token-lead">Everybody’s chasing the next big thing. We’re connecting a few of them.</p>
          <p className="token-description">
            An evolving ecosystem where gaming, digital assets, economics &amp; tokenomics collide.
          </p>
          <div className="token-actions">
            <a className="button primary" href={purchaseUrl} target="_blank" rel="noopener noreferrer">
              GET $RONKEMOON <span aria-hidden="true">↗</span>
            </a>
            <a className="button" href={chartUrl} target="_blank" rel="noopener noreferrer">
              VIEW LIVE CHART <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="token-hero-footer"><span>$RONKEMOON / RONIN</span><span>RONKE SEE. RONKE BUILD. RONKE HODL.</span></div>
      </section>

      <section className="token-next section">
        <div>
          <p className="eyebrow">THE RONKEVERSE, CONNECTED</p>
          <h2>MORE THAN A MEME.<br /><span>A UNIVERSE IN MOTION.</span></h2>
        </div>
        <div className="token-next-copy">
          <p>Gaming, NFT tokenomics, sustainable liquidity injections and interconnected projects, all being engineered to support one another across the Ronkeverse.</p>
          <p>Come for the meme. Stay for the ecosystem. HODL for what comes next.</p>
          <Link className="button primary" href="/community">VISIT THE COMMUNITY <span aria-hidden="true">&gt;</span></Link>
          <div className="token-donation">
            <div>
              <p className="eyebrow">DONATIONS</p>
              <span className="token-donation-network">WALLET NETWORK: RONIN</span>
              <p>Support the RonkeMoon journey directly.</p>
            </div>
            <CopyableAddress className="token-address-copy token-donation-address" address={donationAddress} label="RonkeMoon donation address" />
          </div>
        </div>
      </section>

      <section className="token-signoff">
        <span className="token-signoff-mark" aria-hidden="true">$</span>
        <p className="eyebrow">IN RONKE WE TRUST</p>
        <h2>RONKE SEE.<br /><span>RONKE BUILD. RONKE HODL. 🍌</span></h2>
        <Link className="text-link" href="/explore/ronkverse">Explore the RonkVerse <span aria-hidden="true">&gt;</span></Link>
      </section>
    </div>
  );
}
