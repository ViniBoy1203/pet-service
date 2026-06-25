import {
  Stethoscope,
  Syringe,
  Scissors,
  FlaskConical,
  BedDouble,
  ShieldPlus,
  Smile,
  HeartPulse,
  ArrowRight,
  LucideIcon,
} from "lucide-react";
import Container from "./Container";
import { services } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  syringe: Syringe,
  scissors: Scissors,
  flask: FlaskConical,
  bed: BedDouble,
  shield: ShieldPlus,
  smile: Smile,
  heart: HeartPulse,
};

export default function Services() {
  return (
    <section id="servicos" className="section-padding bg-gradient-to-b from-cream to-primary-50/40">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Nossos serviços</span>
          <h2 className="heading-md mt-4">Tudo o que o seu pet precisa, em um só lugar</h2>
          <p className="body-text mt-4">
            Conteúdo provisório: descrição geral dos serviços oferecidos pela clínica,
            destacando o cuidado em cada etapa do atendimento.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <article key={service.title} className="card group flex flex-col">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500 text-white transition-colors group-hover:bg-primary-600">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{service.description}</p>
                <a
                  href="#contato"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:text-primary-700"
                >
                  Saiba mais
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
