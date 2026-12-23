"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import SiteImage from "./SiteImage";

const navigationGroups = [
  {
    label: "Explore",
    links: [
      { href: "/ronkverse", label: "The RonkVerse" },
      { href: "/experiences", label: "Experiences" },
      { href: "/hall-of-ronke", label: "Hall of Ronke" },
      { href: "/roadmap", label: "Roadmap" },
    ],
  },
  {
    label: "Transparency",
    links: [
      { href: "/investors", label: "Investors" },
      { href: "/holdings", label: "Team Holdings" },
      { href: "/notices", label: "Notices & Disclosures" },
    ],
  },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && openGroup === null) return;

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
        setOpenGroup(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      setMenuOpen(false);
      setOpenGroup(null);
      const focusTarget = menuOpen
        ? headerRef.current?.querySelector<HTMLButtonElement>(".menu-button")
        : headerRef.current?.querySelector<HTMLButtonElement>(".nav-group.is-open .nav-group-trigger");
      focusTarget?.focus();
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, openGroup]);

  function closeNavigation() {
    setMenuOpen(false);
    setOpenGroup(null);
  }

  return (
    <header ref={headerRef}>
      <Link className="brand" href="/" aria-label="RonkeMoon home" onClick={closeNavigation}>
        <SiteImage className="brand-logo" src="/images/hjklogo.png" alt="RonkeMoon" width="2172" height="724" loading="eager" />
      </Link>
      <button
        className="menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "Close" : "Menu"}
      </button>
      <nav id="primary-navigation" className={menuOpen ? "open" : ""} aria-label="Primary navigation">
        {navigationGroups.map(({ label, links }) => {
          const isActive = links.some(({ href }) => pathname === href);
          const isOpen = openGroup === label;
          return (
            <div
              className={`nav-group${isOpen ? " is-open" : ""}`}
              key={label}
              onMouseEnter={() => setOpenGroup(label)}
              onMouseLeave={() => setOpenGroup(null)}
            >
              <button
                className={`nav-group-trigger${isActive ? " active" : ""}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${label.toLowerCase()}-submenu`}
                onClick={() => setOpenGroup(isOpen ? null : label)}
              >
                {label}
              </button>
              <div className="nav-submenu" id={`${label.toLowerCase()}-submenu`}>
                {links.map(({ href, label: linkLabel }) => (
                  <Link
                    key={href}
                    className={pathname === href ? "active" : ""}
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={closeNavigation}
                  >
                    {linkLabel}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
        <Link className={pathname === "/community" ? "active" : ""} href="/community" aria-current={pathname === "/community" ? "page" : undefined} onClick={closeNavigation}>
          Community
        </Link>
        <Link className={pathname === "/ronkemoon" ? "active" : ""} href="/ronkemoon" aria-current={pathname === "/ronkemoon" ? "page" : undefined} onClick={closeNavigation}>
          $RONKEMOON
        </Link>
        <Link className="nav-cta nav-mobile-cta" href="/investors#inquiry" onClick={closeNavigation}>
          GET IN TOUCH <span aria-hidden="true">&gt;</span>
        </Link>
      </nav>
      <Link className="nav-cta" href="/investors#inquiry" onClick={closeNavigation}>
        GET IN TOUCH <span aria-hidden="true">&gt;</span>
      </Link>
    </header>
  );
}
