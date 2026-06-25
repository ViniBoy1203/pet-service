import { CalendarCheck, PawPrint, ShieldCheck } from "lucide-react";
import Container from "./Container";
import { siteConfig } from "@/lib/data";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-cream to-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary-100 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-100 blur-3xl"
      />

      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
        <div className="animate-fade-up text-center lg:text-left">
          <span className="eyebrow">
            <PawPrint className="h-4 w-4" aria-hidden="true" />
            Clínica veterinária
          </span>

          <h1 className="heading-lg mt-5">
            Cuidado veterinário completo para quem você ama
          </h1>

          <p className="body-text mx-auto mt-5 max-w-xl lg:mx-0">
            Conteúdo provisório: na Pet Service, seu pet recebe atendimento próximo,
            humano e atento, do check-up de rotina às situações que exigem cuidado imediato.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <a href="#contato" className="btn-primary w-full sm:w-auto">
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Agendar consulta
            </a>
            <a href="#servicos" className="btn-outline w-full sm:w-auto">
              Ver serviços
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-ink-600 lg:justify-start">
            <ShieldCheck className="h-5 w-5 text-primary-500" aria-hidden="true" />
            <span>{siteConfig.hours}</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-in lg:max-w-none">
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-white shadow-soft">
            <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="Ilustração de cachorro e gato cuidados pela clínica">
              <rect width="400" height="400" fill="#FDECEB" />
              <circle cx="200" cy="180" r="150" fill="#FFFFFF" />
              <g transform="translate(70,150)">
                <ellipse cx="70" cy="130" rx="60" ry="40" fill="#F4C7C0" />
                <circle cx="70" cy="70" r="55" fill="#FFFFFF" stroke="#2A2628" strokeWidth="4" />
                <path d="M25 40 C5 20 0 -10 25 5 C40 15 40 35 25 40 Z" fill="#FFFFFF" stroke="#2A2628" strokeWidth="4" />
                <path d="M115 40 C135 20 140 -10 115 5 C100 15 100 35 115 40 Z" fill="#FFFFFF" stroke="#2A2628" strokeWidth="4" />
                <circle cx="52" cy="68" r="5" fill="#2A2628" />
                <circle cx="88" cy="68" r="5" fill="#2A2628" />
                <ellipse cx="70" cy="85" rx="7" ry="5" fill="#2A2628" />
                <path d="M70 90 C70 100 58 106 50 100" stroke="#2A2628" strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d="M70 90 C70 100 82 106 90 100" stroke="#2A2628" strokeWidth="3" fill="none" strokeLinecap="round" />
              </g>
              <g transform="translate(210,160)">
                <ellipse cx="70" cy="140" rx="55" ry="35" fill="#FBE5E1" />
                <circle cx="70" cy="80" r="50" fill="#E2231A" />
                <path d="M30 50 L15 15 L48 40 Z" fill="#E2231A" />
                <path d="M110 50 L125 15 L92 40 Z" fill="#E2231A" />
                <circle cx="55" cy="80" r="4.5" fill="#1A1819" />
                <circle cx="85" cy="80" r="4.5" fill="#1A1819" />
                <path d="M70 90 l-6 8 h12 z" fill="#1A1819" />
              </g>
              <g aria-hidden="true">
                <circle cx="80" cy="320" r="10" fill="#F4C7C0" />
                <circle cx="320" cy="300" r="14" fill="#FAD5D2" />
              </g>
            </svg>
          </div>

          <div className="absolute -left-4 bottom-6 animate-float rounded-2xl bg-white px-4 py-3 shadow-soft sm:-left-8">
            <p className="text-xs font-semibold text-ink-400">Atendimento</p>
            <p className="text-sm font-bold text-primary-600">Humanizado e atento</p>
          </div>
          <div className="absolute -right-2 top-6 animate-float rounded-2xl bg-white px-4 py-3 shadow-soft [animation-delay:1s] sm:-right-6">
            <p className="text-xs font-semibold text-ink-400">Equipe</p>
            <p className="text-sm font-bold text-primary-600">Qualificada</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
