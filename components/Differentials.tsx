import { Users, Building2, HeartHandshake, CalendarClock, LucideIcon } from "lucide-react";
import Container from "./Container";
import { differentials } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  team: Users,
  structure: Building2,
  care: HeartHandshake,
  schedule: CalendarClock,
};

export default function Differentials() {
  return (
    <section id="diferenciais" className="section-padding bg-white">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Por que escolher a Pet Service</span>
          <h2 className="heading-md mt-4">Diferenciais que fazem a diferença no cuidado do seu pet</h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div key={item.title} className="card text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
