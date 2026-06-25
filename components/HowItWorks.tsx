import Container from "./Container";
import { steps } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section className="section-padding bg-primary-50/40">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Como funciona</span>
          <h2 className="heading-md mt-4">Agendar é simples, em poucos passos</h2>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-500 font-display text-2xl font-extrabold text-white shadow-card">
                {step.number}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
              {index < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute right-[-1.25rem] top-8 hidden h-0.5 w-8 bg-primary-200 lg:block"
                />
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
