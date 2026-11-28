'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { siteNavigation } from '../lib/site-data';
import BrandLogo from './brand-logo';

const groups = [
  ['About', siteNavigation.about],
  ['Products', siteNavigation.products],
  ['Resources', siteNavigation.resources],
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (!navRef.current?.contains(event.target)) setActiveGroup(null);
    }
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, []);

  function closeNavigation() {
    setMenuOpen(false);
    setActiveGroup(null);
  }

  return (
    <>
      <div className="topline"><div className="wrap topline-inner"><span>Steel wire products for industry and construction</span><a href="mailto:info@sawpsteel.com">info@sawpsteel.com <span aria-hidden="true">↗</span></a></div></div>
      <header className="header">
        <div className="wrap nav-wrap">
          <BrandLogo />
          <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>
          <nav ref={navRef} id="main-navigation" className={`nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
            <Link href="/" onClick={closeNavigation}>Home</Link>
            {groups.map(([title, links]) => (
              <details className="nav-group" key={title} open={activeGroup === title}>
                <summary aria-expanded={activeGroup === title} onClick={(event) => { event.preventDefault(); setActiveGroup((current) => current === title ? null : title); }}><span className="nav-group-label">{title}</span><svg className="nav-chevron" aria-hidden="true" viewBox="0 0 12 8"><path d="m1 1.5 5 5 5-5" /></svg></summary>
                <div className="nav-menu">{links.map((link) => <Link href={link.href} key={link.href} onClick={closeNavigation}>{link.label}</Link>)}</div>
              </details>
            ))}
            <Link href="/contact" className="nav-cta" onClick={closeNavigation}>Request a quote <span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
      </header>
    </>
  );
}
