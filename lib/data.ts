export const siteConfig = {
  name: "Pet Service",
  tagline: "Cuidado veterinário completo para quem você ama",
  phoneDisplay: "(00) 0000-0000",
  whatsappDisplay: "(00) 00000-0000",
  whatsappLink: "https://wa.me/5500000000000",
  email: "contato@petservice.com.br",
  address: "Av. Provisória, 000 — Bairro Modelo, Sua Cidade - UF",
  hours: "Seg a Sáb, 08h às 20h · Emergência 24h",
};

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" },
];

export type Service = {
  icon:
    | "stethoscope"
    | "syringe"
    | "scissors"
    | "flask"
    | "bed"
    | "shield"
    | "smile"
    | "heart";
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    icon: "stethoscope",
    title: "Consultas clínicas",
    description:
      "Avaliação completa da saúde do seu pet com profissionais atentos a cada detalhe.",
  },
  {
    icon: "syringe",
    title: "Vacinação",
    description:
      "Calendário de vacinas atualizado para proteger seu animal em todas as fases da vida.",
  },
  {
    icon: "flask",
    title: "Exames laboratoriais",
    description:
      "Exames de sangue, imagem e diagnósticos com retorno rápido e confiável.",
  },
  {
    icon: "scissors",
    title: "Banho e tosa",
    description:
      "Higiene e estética animal com produtos adequados ao tipo de pelagem e pele.",
  },
  {
    icon: "bed",
    title: "Internação",
    description:
      "Estrutura preparada para acompanhamento e recuperação com conforto e segurança.",
  },
  {
    icon: "shield",
    title: "Emergência",
    description:
      "Atendimento prioritário para situações urgentes, com agilidade no acolhimento.",
  },
  {
    icon: "smile",
    title: "Odontologia veterinária",
    description:
      "Cuidados com a saúde bucal para prevenir dores e doenças relacionadas.",
  },
  {
    icon: "heart",
    title: "Check-up geriátrico",
    description:
      "Acompanhamento especializado para pets idosos, com foco em qualidade de vida.",
  },
];

export type Differential = {
  icon: "team" | "structure" | "care" | "schedule";
  title: string;
  description: string;
};

export const differentials: Differential[] = [
  {
    icon: "team",
    title: "Equipe qualificada",
    description: "Profissionais dedicados ao bem-estar e à saúde do seu pet.",
  },
  {
    icon: "structure",
    title: "Estrutura completa",
    description: "Ambiente preparado para consultas, exames e procedimentos.",
  },
  {
    icon: "care",
    title: "Atendimento humanizado",
    description: "Acolhimento próximo para o seu pet e para toda a família.",
  },
  {
    icon: "schedule",
    title: "Agendamento facilitado",
    description: "Marque horários pelo site, telefone ou WhatsApp, sem complicação.",
  },
];

export const steps = [
  {
    number: "01",
    title: "Agende seu horário",
    description: "Escolha o serviço e o melhor horário pelo WhatsApp, telefone ou formulário.",
  },
  {
    number: "02",
    title: "Compareça com seu pet",
    description: "Chegue ao local na data marcada — nossa equipe já estará preparada para recebê-los.",
  },
  {
    number: "03",
    title: "Atendimento especializado",
    description: "Seu pet é avaliado com cuidado, calma e atenção a cada necessidade específica.",
  },
  {
    number: "04",
    title: "Acompanhamento contínuo",
    description: "Orientações claras e retorno disponível para garantir o bem-estar a longo prazo.",
  },
];

export const faqs = [
  {
    question: "Preciso agendar com antecedência?",
    answer:
      "Recomendamos agendar com antecedência para consultas de rotina. Em casos de urgência, entre em contato imediatamente pelo WhatsApp.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "Conteúdo provisório: informe aqui as formas de pagamento aceitas pela sua clínica (cartão, pix, dinheiro, convênios).",
  },
  {
    question: "Atendem emergências fora do horário comercial?",
    answer:
      "Conteúdo provisório: descreva aqui a política de atendimento emergencial da sua clínica.",
  },
];
