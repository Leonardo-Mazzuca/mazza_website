import { AnimatedCounter } from "./ui/animated-counter";

const stats = [
  { value: 30, suffix: "+", label: "Anos de Experiência" },
  { value: 1000, suffix: "+", label: "Alunos Transformados" },
  { value: 15, suffix: "+", label: "Modalidades de Treino" },
  { value: 100, suffix: "%", label: "Dedicação ao Resultado" },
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
