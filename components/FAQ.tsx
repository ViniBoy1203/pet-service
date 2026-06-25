import Container from "./Container";
import { faqs } from "@/lib/data";

export default function FAQ() {
  return (
    <section className="section-padding bg-white">
      <Container className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="eyebrow">Dúvidas frequentes</span>
          <h2 className="heading-md mt-4">Perguntas que podem te ajudar</h2>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl2 border border-ink-100 bg-white p-5 open:border-primary-200"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-ink-900 marker:content-none">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xl font-bold text-primary-500 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
