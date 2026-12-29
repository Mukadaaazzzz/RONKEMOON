"use client";

import { useEffect, useRef, useState } from "react";
import SiteImage from "./SiteImage";

const art = {
  "hall-of-ronke": [
    ["New/file_00000000927c81fd938adb9e53162c4a.png", "THE SIGNAL", "Ideas become a universe."],
    ["New/file_00000000897881fd939812a73753fb9b.png", "THE JOURNEY", "Every chapter begins with a first step."],
    ["curated/community-belonging.png", "THE COMMUNITY", "Many voices, one orbit."],
    ["curated/community-together.png", "THE PARTICIPANTS", "Every explorer adds to the story."],
    ["curated/community-voice.png", "THE CONNECTION", "Every contribution carries the signal forward."],
    ["curated/ronkverse-goddess.png", "LEGACY", "Milestones worth remembering."],
    ["curated/community-circle.png", "BELONGING", "A shared signal across the universe."],
  ],
  ronkverse: [["ronkverse-cosmic.png", "VISUAL LOG / 01", "A new route begins to form."], ["curated/ronkverse-city-life.png", "THE SPACE", "Every universe begins somewhere."], ["exp4.png", "VISUAL LOG / 03", "The universe opens further."]],
  experiences: [["New/file_00000000897881fd939812a73753fb9b.png", "PLAY / 01", "The first hand is coming."], ["exp1.png", "VISUAL LOG / 02", "The experience expands."], ["exp2.png", "VISUAL LOG / 03", "A new chapter comes into view."]],
  roadmap: [["exp3.png", "STAGE 01", "Resources enter orbit."], ["curated/ronkverse-third.png", "STAGE 02", "The world comes alive."], ["exp4.png", "STAGE 03", "Systems begin to move."]],
  investors: [["New/file_00000000ac6481fdb121cfac066a4136.png", "CAPITAL", "Resources in motion."], ["New/IMG-20261130-WA0026.jpg", "CONVICTION", "Long-term thinking."], ["New/file_00000000cec481fd9129628ca414223b.png", "ALIGNMENT", "A shared signal."]],
  holdings: [["New/file_00000000d0ac81fd9b54f92c65ac6ea5.png", "OPERATORS", "The people behind the system."], ["New/file_00000000d64481fdaca156f6db63a3e3.png", "SIGNALS", "Public information, clearly presented."], ["New/file_00000000f9e0821293710983c94a7c6e.png", "VERIFICATION", "Trust should be checkable."]],
  community: [["New/file_000000005e5481fd990285e701fb2f64.png", "BELONGING", "Find your people at the edge of the map."], ["New/file_000000006aac81fd958fa32adc94b578.png", "PARTICIPATION", "Bring your own signal into the room."], ["New/file_000000006d3c81fd81acf1baaa46530c.png", "TOGETHER", "A shared world, shared forward motion."]],
  notices: [["curated/art-19.png", "CLARITY", "Say what is known."], ["curated/art-20.png", "CONTEXT", "Make room for what evolves."], ["curated/art-21.png", "RESPONSIBILITY", "Build with open eyes."]],
} as const;

const roadmapMaps = [
  ["1.jpeg", "ROADMAP 01", "LAW"],
  ["2.jpeg", "ROADMAP 02", "PUBLIC SYSTEMS"],
  ["3.jpeg", "ROADMAP 03", "ECOSYSTEM CURRENCY"],
  ["4.jpeg", "ROADMAP 04", "ECOSYSTEM DEVELOPMENT"],
  ["5.jpeg", "ROADMAP 05", "MULTICHAIN CORE"],
  ["6.jpeg", "ROADMAP 06", "PRODUCT & INFRASTRUCTURE"],
  ["7.jpeg", "ROADMAP 07", "COMPUTE"],
  ["8.jpeg", "ROADMAP 08", "Ei Ei-O"],
  ["09.jpeg", "ROADMAP 09", "E ENERGY"],
] as const;

export default function ArtTriptych({ page }: { page: keyof typeof art }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const [activeRoadmapMapIndex, setActiveRoadmapMapIndex] = useState<number | null>(null);
  const triptychRef = useRef<HTMLDivElement>(null);
  const roadmapDialogRef = useRef<HTMLDialogElement>(null);
  const isHall = page === "hall-of-ronke";
  const slides = art[page];

  function updateMobileActiveIndex() {
    const carousel = triptychRef.current;
    if (!carousel) return;

    const center = carousel.scrollLeft + carousel.clientWidth / 2;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    Array.from(carousel.children).forEach((child, index) => {
      const tile = child as HTMLElement;
      const distance = Math.abs(tile.offsetLeft + tile.offsetWidth / 2 - center);
      if (distance < nearestDistance) {
        nearestIndex = index;
        nearestDistance = distance;
      }
    });

    setMobileActiveIndex(nearestIndex);
  }

  function goToMobileSlide(index: number) {
    const carousel = triptychRef.current;
    const slide = carousel?.children[index];
    if (!carousel || !(slide instanceof HTMLElement)) return;

    slide.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
  }

  useEffect(() => {
    if (!isHall) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(interval);
  }, [isHall, slides.length]);

  useEffect(() => {
    if (page !== "roadmap" || activeRoadmapMapIndex === null) return;
    const dialog = roadmapDialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, [activeRoadmapMapIndex, page]);

  if (page === "notices" || page === "holdings" || page === "investors" || page === "community") return null;

  if (isHall) {
    const activeSlide = slides[activeIndex];
    const [activeSrc, activeLabel, activeCaption] = activeSlide;

    function showPrevious() {
      setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
    }

    function showNext() {
      setActiveIndex((current) => (current + 1) % slides.length);
    }

    return (
      <section className="hall-gallery" aria-label="Hall of Ronke visual slideshow">
        <div className="hall-gallery-heading">
          <div>
            <span className="eyebrow">RONKVERSE ARCHIVE / HALL OF RONKE</span>
            <h2>THE PEOPLE.<br /><span>THE MOMENTS.</span></h2>
          </div>
          <div className="hall-gallery-controls" aria-label="Slideshow controls">
            <button type="button" onClick={showPrevious} aria-label="Previous image">&larr;</button>
            <span>{String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
            <button type="button" onClick={showNext} aria-label="Next image">&rarr;</button>
          </div>
        </div>
        <div className="hall-gallery-stage" key={activeSrc}>
          <SiteImage src={`/images/${activeSrc}`} alt={activeCaption} />
          <div className="hall-gallery-caption">
            <span>{activeLabel}</span>
            <strong>{activeCaption}</strong>
          </div>
          <div className="hall-gallery-progress" key={`progress-${activeIndex}`} />
        </div>
        <div className="hall-gallery-thumbs">
          {slides.map(([src, label, caption], index) => (
            <button
              type="button"
              key={src}
              className={index === activeIndex ? "active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${label}: ${caption}`}
              aria-current={index === activeIndex ? "true" : undefined}
            >
              <SiteImage src={`/images/${src}`} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </section>
    );
  }

  if (page === "roadmap") {
    const activeMap = activeRoadmapMapIndex === null ? null : roadmapMaps[activeRoadmapMapIndex];
    const activeMapIndex = activeRoadmapMapIndex ?? 0;

    return (
      <section className="roadmap-visuals" aria-label="RonkeMoon roadmap maps">
        <div className="roadmap-visuals-heading">
          <div>
            <span className="eyebrow">THE SACRED ECOSYSTEM / COMPLETE MAP</span>
            <h2>THE ROUTE<br /><span>FORWARD.</span></h2>
          </div>
        </div>

        <div className="roadmap-full-map" aria-label="Complete RonkeMoon roadmap">
          <SiteImage
            src="/roadm2.png"
            alt="Complete sacred ecosystem roadmap"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            draggable={false}
            onContextMenu={(event) => event.preventDefault()}
          />
        </div>

        <div className="roadmap-section-intro">
          <p className="eyebrow">THE ROADMAP / FROM FOUNDATION TO EXPANSION</p>
          <p>Every connection begins somewhere. Explore the systems, milestones, and ambitions shaping the RonkeMoon universe.</p>
        </div>

        <div className="roadmap-map-grid">
          {roadmapMaps.map(([filename, label, caption], index) => (
            <article
              className="roadmap-map-card"
              key={filename}
              aria-label={`${label}: ${caption}`}
            >
              <button
                type="button"
                className="roadmap-map-open"
                onClick={() => setActiveRoadmapMapIndex(index)}
                aria-label={`Open full-size image: ${label}, ${caption}`}
              >
                <span className="roadmap-map-image">
                  <img
                    src={`/roadd/${filename.replace(/\.jpeg$/i, ".webp")}`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    onContextMenu={(event) => event.preventDefault()}
                  />
                </span>
                <span className="roadmap-map-caption">
                  <strong>{label}</strong>
                  <span>{caption}</span>
                </span>
              </button>
            </article>
          ))}
        </div>

        <dialog
          ref={roadmapDialogRef}
          className="roadmap-lightbox"
          aria-labelledby="roadmap-lightbox-title"
          onClose={() => setActiveRoadmapMapIndex(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          {activeMap ? (
            <>
              <div className="roadmap-lightbox-heading">
                <div>
                  <p className="eyebrow">{activeMap[1]}</p>
                  <h3 id="roadmap-lightbox-title">{activeMap[2]}</h3>
                </div>
                <button
                  type="button"
                  className="roadmap-lightbox-close"
                  onClick={() => roadmapDialogRef.current?.close()}
                  aria-label="Close roadmap image"
                  autoFocus
                >
                  &times;
                </button>
              </div>
              <div className="roadmap-lightbox-image">
                <img
                  src={`/roadd/${activeMap[0].replace(/\.jpeg$/i, ".webp")}`}
                  alt={`${activeMap[1]}: ${activeMap[2]}`}
                  draggable={false}
                />
              </div>
              <div className="roadmap-lightbox-controls">
                <button
                  type="button"
                  onClick={() => setActiveRoadmapMapIndex((activeMapIndex + roadmapMaps.length - 1) % roadmapMaps.length)}
                  aria-label="Previous roadmap image"
                >
                  &larr; PREVIOUS
                </button>
                <span>{String(activeMapIndex + 1).padStart(2, "0")} / {String(roadmapMaps.length).padStart(2, "0")}</span>
                <button
                  type="button"
                  onClick={() => setActiveRoadmapMapIndex((activeMapIndex + 1) % roadmapMaps.length)}
                  aria-label="Next roadmap image"
                >
                  NEXT &rarr;
                </button>
              </div>
            </>
          ) : null}
        </dialog>
      </section>
    );
  }

  return <section className={`art-triptych art-triptych-${page}`} aria-label={`${page} visual series`}>
    <div className="art-triptych-intro"><span className="eyebrow">RONKVERSE VISUAL LOG / {page.toUpperCase()}</span><span>03 SIGNALS / CURATED FROM THE ARCHIVE</span></div>
    <div
      className="art-triptych-mobile-controls"
      role="group"
      aria-label="Visual series controls"
    >
      <button type="button" onClick={() => goToMobileSlide((mobileActiveIndex + slides.length - 1) % slides.length)} aria-label="Previous image">&larr;</button>
      <div className="art-triptych-pagination">
        <span aria-live="polite">{String(mobileActiveIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
        <div>
          {slides.map((slide, index) => {
            const [src, label] = slide;
            return (
              <button
                type="button"
                key={src}
                onClick={() => goToMobileSlide(index)}
                aria-label={`Show image ${index + 1}: ${label}`}
                aria-current={index === mobileActiveIndex ? "true" : undefined}
              />
            );
          })}
        </div>
      </div>
      <button type="button" onClick={() => goToMobileSlide((mobileActiveIndex + 1) % slides.length)} aria-label="Next image">&rarr;</button>
    </div>
    <div
      ref={triptychRef}
      className="art-triptych-grid"
      onScroll={updateMobileActiveIndex}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${page} visual series`}
    >
      {slides.map(([src, label, caption], index) => (
        <figure
          key={`${page}-${src}`}
          className={`art-tile art-tile-${index}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${slides.length}: ${label}`}
        >
          <SiteImage src={`/images/${src}`} alt={caption} loading="lazy" />
          <figcaption><span>{label}</span><strong>{caption}</strong></figcaption>
        </figure>
      ))}
    </div>
    <p className="art-triptych-swipe-hint">Swipe to explore <span aria-hidden="true">&rarr;</span></p>
  </section>;
}
