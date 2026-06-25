import type { Metadata } from "next";
import { Nunito, Baloo_2 } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pet Service | Clínica Veterinária",
  description:
    "Pet Service é uma clínica veterinária dedicada ao cuidado completo do seu pet: consultas, vacinação, exames, banho e tosa, internação e emergência.",
  keywords: [
    "clínica veterinária",
    "pet service",
    "veterinário",
    "vacinação de pets",
    "banho e tosa",
    "emergência veterinária",
  ],
  openGraph: {
    title: "Pet Service | Clínica Veterinária",
    description:
      "Cuidado veterinário completo para quem você ama: consultas, vacinação, exames, banho e tosa, internação e emergência.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} ${baloo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
