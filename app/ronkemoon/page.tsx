import type { Metadata } from "next";
import Link from "next/link";
import SiteImage from "../../components/SiteImage";

export const metadata: Metadata = {
  title: "$RONKEMOON — Coming Soon | RonkeMoon",
  description:
    "The next RonkeMoon chapter is taking shape. Follow official RonkeMoon channels for verified $RONKEMOON announcements.",
};

export default function RonkeMoonTokenPage() {
  return (
    <div className="token-page">
      <section className="token-hero">
        <div className="token-orbit-art" aria-hidden="true">
          <SiteImage className="token-feature-art" src="/images/New/file_000000008d1481fd8c61824dcf421a3a.png" alt="" />
        </div>
        <div className="token-hero-copy">
          <p className="eyebrow"><i className="status-dot" /> A NEW SIGNAL IN THE RONKVERSE</p>
          <h1><span className="token-symbol">$</span>RONKEMOON</h1>
          <p className="token-lead">A new chapter is taking shape.</p>
          <p className="token-description">
            The RonkeMoon universe keeps expanding. Something new is on the horizon—
            we’ll share the details when the time is right.
          </p>
          <div className="token-status"><span className="token-status-dot" /> COMING SOON</div>
        </div>
        <div className="token-hero-footer"><span>RONKEMOON / TOKEN SIGNAL</span><span>THE NEXT CHAPTER IS FORMING</span></div>
      </section>

      <section className="token-next section">
        <div>
          <p className="eyebrow">THE SIGNAL WILL BE CLEAR</p>
          <h2>WHEN IT’S READY,<br /><span>YOU’LL HEAR IT HERE.</span></h2>
        </div>
        <div className="token-next-copy">
          <p>We’re preparing the next part of the RonkeMoon story with care. For now, stay close to the universe and follow our official channels for verified news.</p>
          <Link className="button primary" href="/community">VISIT THE COMMUNITY <span aria-hidden="true">&gt;</span></Link>
          <p className="token-note">No launch date or contract address has been announced. Check official RonkeMoon channels for updates.</p>
        </div>
      </section>

      <section className="token-signoff">
        <span className="token-signoff-mark" aria-hidden="true">$</span>
        <p className="eyebrow">IN RONKE WE TRUST</p>
        <h2>THE UNIVERSE<br /><span>IS STILL EXPANDING.</span></h2>
        <Link className="text-link" href="/ronkverse">Explore the RonkVerse <span aria-hidden="true">&gt;</span></Link>
      </section>
    </div>
  );
}
