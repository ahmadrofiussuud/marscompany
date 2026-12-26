"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/site";

const links = [
  ["Tentang", "about"],
  ["Layanan", "services"],
  ["Proyek", "work"],
  ["Proses", "process"],
  ["Kontak", "contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label={`${siteConfig.name} beranda`}>
          {siteConfig.shortName}
        </a>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {links.map(([label, href]) => (
            <a key={href} href={`#${href}`}>{label}</a>
          ))}
        </nav>

        <a className="button button-dark header-cta" href="#contact">Diskusikan proyek <span aria-hidden="true">?</span></a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Navigasi mobile">
          {links.map(([label, href]) => (
            <a key={href} href={`#${href}`} onClick={closeMenu}>{label}</a>
          ))}
          <a className="button button-dark" href="#contact" onClick={closeMenu}>Diskusikan proyek <span aria-hidden="true">?</span></a>
        </nav>
      )}
    </header>
  );
}

