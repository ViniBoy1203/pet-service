import { CheckCircle2 } from "lucide-react";
import Container from "./Container";
import Logo from "./Logo";

const points = [
  "Atendimento próximo, com tempo e atenção para cada tutor",
  "Profissionais comprometidos com a atualização constante",
  "Estrutura pensada para o conforto e segurança dos animais",
  "Comunicação clara antes, durante e depois do atendimento",
];

export default function About() {
  return (
    <section id="sobre" className="section-padding bg-white">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center rounded-[2.5rem] bg-primary-50 lg:max-w-none">
          <div className="flex h-40 w-40 items-center justify-center rounded-[2rem] bg-white p-4 shadow-soft sm:h-48 sm:w-48">
            <Logo className="h-full w-full" />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-[2rem] border-2 border-dashed border-primary-200"
          />
        </div>

        <div>
          <span className="eyebrow">Sobre a Pet Service</span>
          <h2 className="heading-md mt-4">Um cuidado pensado para cada pet e cada família</h2>
          <p className="body-text mt-4">
            Conteúdo provisório: apresente aqui a história, a missão e os valores da
            sua clínica. Fale sobre o que motiva a equipe e o tipo de cuidado que os
            tutores podem esperar ao escolher a Pet Service.
          </p>

          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
                <span className="text-sm text-ink-600 sm:text-base">{point}</span>
              </li>
            ))}
          </ul>

          <a href="#contato" className="btn-primary mt-8">
            Conhecer a clínica
          </a>
        </div>
      </Container>
    </section>
  );
}
