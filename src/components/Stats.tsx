import { AnimatedCounter } from "./ui/animated-counter";

const stats = [
  { value: 30, suffix: "+", label: "Anos em Aulas & Treino" },
  { value: 2, suffix: "x", label: "Bi-Campeão Nacional" },
  { value: 6, suffix: "+", label: "Modalidades em Grupo" },
  { value: 3, suffix: "", label: "Continentes Atuando" },
];

export function Stats() {
  return (
    <section className="relative border-y border-white/5 bg-mazza-charcoal py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <AnimatedCounter
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
          />
        ))}
      </div>
    </section>
  );
}
