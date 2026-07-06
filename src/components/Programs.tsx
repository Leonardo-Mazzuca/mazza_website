import { motion } from "framer-motion";
import { WHATSAPP_URL } from "../lib/constants";

const programs = [
  {
    number: "01",
    title: "Hipertrofia & Força",
    description:
      "Programa focado em ganho de massa muscular e aumento de força, com periodização avançada e acompanhamento nutricional básico.",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&h=800&fit=crop",
    tags: ["Musculação", "Força", "Massa Muscular"],
  },
  {
    number: "02",
    title: "Condicionamento & Emagrecimento",
    description:
      "Treinos de alta intensidade combinando cardio, funcional e musculação para queimar gordura e definir o corpo de forma saudável.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=800&fit=crop",
    tags: ["Cardio", "Funcional", "Emagrecimento"],
  },
  {
    number: "03",
    title: "Reabilitação & Mobilidade",
    description:
      "Programa especializado para recuperação de lesões, melhoria da postura e ganho de mobilidade com exercícios seguros e progressivos.",
    image:
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&h=800&fit=crop",
    tags: ["Reabilitação", "Postura", "Mobilidade"],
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

        <div className="grid gap-8 lg:grid-cols-3">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-3xl border border-white/5 bg-mazza-charcoal"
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

              <div className="p-8">
                <h3 className="font-display text-2xl font-bold tracking-wide uppercase">
                  {program.title}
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
