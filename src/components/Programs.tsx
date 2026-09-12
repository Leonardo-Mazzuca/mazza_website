import { motion } from "framer-motion";
import { WHATSAPP_URL } from "../lib/constants";

type Program = {
  number: string;
  title: string;
  titleLines?: [string, string];
  description: string;
  image: string;
  tags: string[];
};

const programs: Program[] = [
  {
    number: "01",
    title: "Localizada & Spinning",
    description:
      "Combinação de fortalecimento muscular com localizada e bike indoor no spinning, para tonificar o corpo e elevar a resistência cardiovascular.",
    image:
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&h=800&fit=crop",
    tags: ["Localizada", "Spinning", "Força"],
  },
  {
    number: "02",
    title: "Condicionamento Físico",
    titleLines: ["Condicionamento", "Físico"],
    description:
      "Melhore resistência, disposição e performance com exercícios variados e acompanhamento profissional.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=800&fit=crop",
    tags: ["Resistência", "Cardio", "Performance"],
  },
  {
    number: "03",
    title: "Calistenia",
    description:
      "Treino com peso corporal para ganho de força, controle e mobilidade, usando barras, solo e movimentos funcionais avançados.",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&h=800&fit=crop",
    tags: ["Peso Corporal", "Força", "Mobilidade"],
  },
  {
    number: "04",
    title: "HIIT",
    description:
      "Treinos intervalados de alta intensidade para queimar gordura, acelerar o metabolismo e maximizar resultados em menos tempo.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=800&fit=crop",
    tags: ["Alta Intensidade", "Emagrecimento", "Cardio"],
  },
];

export function Programs() {
  return (
    <section id="programas" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display mb-16 text-4xl font-black tracking-tight uppercase md:text-5xl"
        >
          Meus Programas de Treino
        </motion.h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/5 bg-mazza-charcoal"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mazza-charcoal via-mazza-charcoal/40 to-transparent" />
                <span className="font-display absolute top-6 left-6 text-6xl font-black text-mazza-lime/30">
                  {program.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="font-display min-h-[3.25rem] text-lg leading-tight font-bold tracking-normal uppercase md:text-xl">
                  {program.titleLines ? (
                    program.titleLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))
                  ) : (
                    program.title
                  )}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                  {program.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {program.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-mazza-royal px-10 py-4 text-sm font-bold tracking-wider text-white uppercase transition-all hover:bg-mazza-blue hover:shadow-[0_0_30px_rgba(37,99,235,0.4)]"
          >
            Quero Montar Meu Programa
          </a>
        </motion.div>
      </div>
    </section>
  );
}
