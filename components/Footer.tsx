import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";
import Container from "./Container";
import Logo from "./Logo";
import { navLinks, siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-100">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3 shadow-soft">
            <Logo className="h-14 w-auto" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-100/70">
            Conteúdo provisório: cuidado veterinário completo, com atenção e
            proximidade para o seu pet em cada etapa.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href="#"
              aria-label="Pet Service no Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary-500"
            >
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#"
              aria-label="Pet Service no Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary-500"
            >
              <Facebook className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">
            Navegação
          </h3>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-ink-100/70 transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">
            Serviços
          </h3>
          <ul className="mt-4 space-y-2.5">
            {["Consultas clínicas", "Vacinação", "Banho e tosa", "Internação"].map((item) => (
              <li key={item}>
                <a href="#servicos" className="text-sm text-ink-100/70 transition-colors hover:text-white">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">
            Contato
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-100/70">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {siteConfig.whatsappDisplay}
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {siteConfig.email}
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {siteConfig.address}
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-ink-100/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Pet Service. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white">
              Política de privacidade
            </Link>
            <Link href="#" className="hover:text-white">
              Termos de uso
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
