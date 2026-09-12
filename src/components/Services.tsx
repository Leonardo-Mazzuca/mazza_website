import { motion } from "framer-motion";
import {
  IconUser,
  IconUsers,
  IconDeviceLaptop,
  IconBarbell,
} from "@tabler/icons-react";

const groupModalities = [
  "Aeróbica",
  "Localizada",
  "Circuito",
  "Training",
  "Spinning",
  "Step",
] as const;

type Service = {
  icon: typeof IconUsers;
  title: string;
  description: string;
  image: string;
  tags?: readonly string[];
};

const services: Service[] = [
  {
    icon: IconUsers,
    title: "Aulas em Grupo",
    description:
      "Aulas dinâmicas e motivadoras nas modalidades: aeróbica, localizada, circuito, training, spinning e step.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop",
    tags: groupModalities,
  },
  {
    icon: IconBarbell,
    title: "Aeróbica Competitiva",
    description:
      "Preparação técnica e artística para atletas e equipes, com a experiência de um bi-campeão nacional.",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop",
  },
  {
    icon: IconUser,
    title: "Treinamento Desportivo",
    description:
      "Programas personalizados de condicionamento físico, força e resistência para resultados consistentes.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop",
  },
  {
    icon: IconDeviceLaptop,
    title: "Consultoria & Eventos",
    description:
      "Ministração de aulas e workshops em convenções nacionais e internacionais — Europa, EUA e América Latina.",
    image:
      "https://images.unsplash.com/photo-1599058945522-28d584b6f53f?w=400&h=400&fit=crop",
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display max-w-lg text-4xl font-black tracking-tight uppercase md:text-5xl"
          >
            Minha Fórmula de Treino
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="max-w-md text-neutral-400"
          >
            Três décadas de experiência em aulas em grupo e treinamento
            desportivo. Metodologia testada em academias, palcos e competições
            de aeróbica em todo o mundo.
          </motion.p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-mazza-charcoal"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mazza-charcoal to-transparent" />
                <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-mazza-lime text-mazza-dark">
                  <service.icon size={20} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold tracking-wide uppercase">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {service.description}
                </p>
                {service.tags && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-mazza-lime/20 bg-mazza-lime/5 px-2.5 py-0.5 text-xs text-mazza-lime"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
