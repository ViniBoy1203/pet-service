import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Container from "./Container";
import ContactForm from "./ContactForm";
import { siteConfig } from "@/lib/data";

const infoItems = [
  { icon: Phone, label: "Telefone / WhatsApp", value: siteConfig.whatsappDisplay },
  { icon: Mail, label: "E-mail", value: siteConfig.email },
  { icon: MapPin, label: "Endereço", value: siteConfig.address },
  { icon: Clock, label: "Horário", value: siteConfig.hours },
];

export default function Contact() {
  return (
    <section id="contato" className="section-padding bg-primary-50/40">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Fale com a gente</span>
          <h2 className="heading-md mt-4">Vamos cuidar do seu pet juntos</h2>
          <p className="body-text mt-4">
            Preencha o formulário ou utilize um dos canais abaixo. Nossa equipe
            retorna o contato o mais rápido possível.
          </p>

          <dl className="mt-8 space-y-5">
            {infoItems.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-500 text-white">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-semibold text-ink-900 sm:text-base">{item.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <ContactForm />
      </Container>
    </section>
  );
}
