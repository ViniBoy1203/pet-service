import { PhoneCall, MessageCircle } from "lucide-react";
import Container from "./Container";
import { siteConfig } from "@/lib/data";

export default function CTASection() {
  return (
    <section className="section-padding relative overflow-hidden bg-primary-500">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-white/10"
      />

      <Container className="relative text-center text-white">
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl lg:text-4xl">
          Pronto para cuidar do seu pet com quem entende do assunto?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-50">
          Fale com a nossa equipe agora mesmo e agende o atendimento ideal para o seu animal.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-white text-primary-600 hover:bg-primary-50 w-full sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Agendar pelo WhatsApp
          </a>
          <a
            href={`tel:${siteConfig.phoneDisplay.replace(/\D/g, "")}`}
            className="btn border-2 border-white text-white hover:bg-white/10 w-full sm:w-auto"
          >
            <PhoneCall className="h-5 w-5" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
        </div>
      </Container>
    </section>
  );
}
