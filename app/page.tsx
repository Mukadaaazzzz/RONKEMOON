"use client";

import Link from "next/link";
import SiteImage from "../components/SiteImage";
import Universe from "../components/Universe";

function HolidayPopup() {
  return (
    <>
      <input
        className="holiday-toggle"
        id="holiday-popup-toggle"
        type="checkbox"
        defaultChecked
        aria-label="Show holiday message"
      />
      <div
        className="holiday-modal"
        role="dialog"
        aria-modal="true"
        aria-label="RonkeMoon holiday message"
      >
        <label
          className="holiday-backdrop"
          htmlFor="holiday-popup-toggle"
          aria-label="Close holiday message"
        />
        <div className="holiday-card statement-card">
          <label
            className="holiday-close"
            htmlFor="holiday-popup-toggle"
            aria-label="Close holiday message"
          >
            &times;
          </label>
          <div className="statement-layout">
            <div className="statement-art">
              <SiteImage
                src="/newpopup.jpeg"
                alt="RonkeMoon official statement: Continued in Transparency"
                loading="eager"
              />
              <Link
                className="statement-notice-hitarea"
                href="/transparency/notices"
                aria-label="Open RonkeMoon transparency notices"
              >
                ronkemoon.com/transparency/notices
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Home() {
  const experiences = [
    ["01", "/images/exp1.png", "PLAY", "Entertainment without boundaries.", "Gaming, interactive challenges, and experiences designed to bring people together.", "/explore/experiences"],
    ["02", "/images/exp3.png", "BUILD", "Where ideas become reality.", "Creativity, technology, and ambitious ideas. Each product is another step forward.", "/explore/roadmap"],
    ["03", "/images/grow.png", "GROW", "Powered by our community.", "A universe shaped through participation, shared experiences, and collaboration.", "/community"],
    ["04", "/images/curated/art-09.png", "EXPLORE", "Beyond the familiar.", "New applications, partnerships, and discoveries. There’s always another horizon.", "/explore/ronkverse"],
  ];
  const stages = ["Discover", "Create", "Connect", "Expand"];
  const tickerPhrases = ["PLAY", "BUILD", "EXPLORE", "GROW", "IN RONKE WE TRUST"];

  return (
    <div className="home-page">
      <HolidayPopup />
      <section className="hero">
        <SiteImage
          className="hero-background"
          src="/images/New/IMG-20261130-WA0026.webp"
          alt=""
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-grid" />
        <div className="hero-copy">
          <h1>
            ONE RONKEVERSE,<br />
            <span>INFINITE</span><br />
            POSSIBILITIES<span className="period">.</span>
          </h1>
          <p>Some projects promise the moon. We got distracted building a universe.</p>
          <div className="actions">
            <Link className="button primary" href="/explore/ronkverse">
              EXPLORE THE UNIVERSE <span>&gt;</span>
            </Link>
            <Link className="text-link" href="/explore/roadmap">
              Discover what&apos;s next <span>&gt;</span>
            </Link>
          </div>
          <div className="hero-note">
            <span className="tiny-orbit">*</span> A little lost?<br />
            <span className="muted">Perfect. So are we.</span>
          </div>
        </div>
        <div className="hero-brand-art" aria-hidden="true">
          <SiteImage src="/images/New/file_00000000927c81fd938adb9e53162c4a.png" alt="" />
        </div>
        <Universe />
      </section>

      <div
        className="ticker"
        role="img"
        aria-label="Play, build, explore, grow, in Ronke we trust. Hover or focus to pause."
        tabIndex={0}
      >
        <div className="ticker-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy}>
              {tickerPhrases.map((phrase, index) => (
                <span className="ticker-item" key={phrase}>
                  <span className={index === tickerPhrases.length - 1 ? "ticker-phrase ticker-phrase-highlight" : "ticker-phrase"}>
                    {phrase}
                  </span>
                  <span className="ticker-separator">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="proof-strip" aria-label="RonkeMoon at a glance">
        <div><strong>01</strong><span>CONNECTED UNIVERSE</span></div>
        <div><strong>07</strong><span>ACTIVE ORBITS</span></div>
        <div><strong>02</strong><span>PUBLIC WALLET STREAMS</span></div>
        <div><strong>&infin;</strong><span>POSSIBILITIES AHEAD</span></div>
      </section>

      <section className="section intro">
        <div>
          <p className="eyebrow">01 / BEYOND THE MOON</p>
          <div className="intro-art-wrap">
            <SiteImage
              className="intro-art"
              src="/images/moreby.jpeg"
              alt="RonkeMoon character resting among glowing mushrooms and cosmic creatures"
            />
            <span>THE VERSE IS EVOLVING</span>
          </div>
        </div>
        <div>
          <h2>THERE&apos;S MORE<br />BEYOND <span>THE MOON.</span></h2>
          <p className="lead">
            We&apos;re not here to build just one thing.<br />
            One RonkeVerse today, a multiverse tomorrow.
          </p>
          <p>
            Big dreams, tiny astronauts, and absolutely no plans to slow down. From games to
            galaxies, we&apos;re building a playground for the wildly curious, and you&apos;ve got a
            front-row seat.
          </p>
          <Link href="/explore/ronkverse" className="text-link">Enter the RonkVerse &gt;</Link>
        </div>
      </section>

      <section className="section experiences">
        <div className="section-title">
          <div>
            <p className="eyebrow">02 / FIND YOUR ORBIT</p>
            <h2>THE PLOT THICKENS.<br /><span>THE UNIVERSE EXPANDS.</span></h2>
          </div>
        </div>
        <div className="experience-grid">
          {experiences.map(([number, icon, title, subtitle, copy, href]) => (
            <Link className="experience-card" href={href} key={title}>
              <div className="card-top"><span>{number} /</span><span>&gt;</span></div>
              <div className="card-symbol"><SiteImage src={icon} alt="" /></div>
              <h3>{title}</h3>
              <strong>{subtitle}</strong>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="roadmap-teaser section">
        <div>
          <p className="eyebrow">03 / THE NEXT ORBIT</p>
          <h2>THE MAP<br /><span>ENDS HERE.</span></h2>
          <p>
            Beyond this point lie undiscovered worlds, untold stories, and a few things the Ronkes
            haven&apos;t quite figured out yet.
          </p>
          <Link href="/explore/ronkverse" className="button outline">ENTER THE RONKVERSE &gt;</Link>
        </div>
        <div className="stage-stack">
          {stages.map((stage, index) => (
            <Link
              key={stage}
              href={index === 1 ? "/explore/roadmap" : index === 2 ? "/community" : index === 3 ? "/explore/ronkverse" : "/explore/experiences"}
            >
              <span>0{index + 1}</span><h3>{stage}</h3><span>&gt;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="join-banner">
        <p className="eyebrow">OF ALL THE MOONS IN ALL THE UNIVERSE</p>
        <h2>THE RONKEVERSE<br />WOULDN'T BE HOME<br />WITHOUT ITS<br /><span>RONKES.</span></h2>
        <p>Come for the bananas. Stay for the family.<br />There's always room for one more Ronke.</p>
        <Link href="/community" className="button primary">ENTER RONKEMOON &gt;</Link>
        <span className="banner-watermark">RONKVERSE FOR LIFE</span>
      </section>
    </div>
  );
}
