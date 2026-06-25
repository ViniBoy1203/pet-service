"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import Container from "./Container";
import { navLinks, siteConfig } from "@/lib/data";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-white/95 shadow-soft backdrop-blur-sm" : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link href="#inicio" className="flex items-center gap-2" aria-label="Pet Service — início">
          <Logo className="h-12 w-auto sm:h-14" priority />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-ink-600 transition-colors hover:text-primary-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${siteConfig.phoneDisplay.replace(/\D/g, "")}`}
            className="flex items-center gap-2 text-sm font-semibold text-ink-600 hover:text-primary-600"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <a href="#contato" className="btn-primary">
            Agendar consulta
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-ink-900 lg:hidden"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </Container>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-20 z-40 origin-top border-t border-ink-100 bg-white shadow-soft transition-all duration-300 lg:hidden ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <Container className="flex flex-col gap-1 py-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-semibold text-ink-900 hover:bg-primary-50 hover:text-primary-600"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${siteConfig.phoneDisplay.replace(/\D/g, "")}`}
            className="flex items-center gap-2 rounded-lg px-3 py-3 text-base font-semibold text-ink-900 hover:bg-primary-50 hover:text-primary-600"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <a
            href="#contato"
            onClick={() => setIsOpen(false)}
            className="btn-primary mt-3 w-full"
          >
            Agendar consulta
          </a>
        </Container>
      </div>
    </header>
  );
}
