import { motion } from "framer-motion";
import { TextGenerateEffect } from "./ui/text-generate-effect";
import { WHATSAPP_URL } from "../lib/constants";

export function About() {
  return (
    <section id="sobre" className="relative overflow-hidden py-24">
      <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-transparent via-mazza-lime/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display mb-8 text-4xl font-black tracking-tight uppercase md:text-5xl">
              Sobre Mim
            </h2>

            <TextGenerateEffect
              words="Há mais de 30 anos dedico minha vida à transformação física e mental de pessoas que buscam resultados de verdade. Não sou apenas um personal trainer — sou um mentor, um coach e um parceiro na sua jornada."
              className="text-base font-normal text-neutral-300 md:text-lg"
            />

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 space-y-4 text-neutral-400"
            >
              <p>
                Minha trajetória começou nos anos 90, quando a educação física
                ainda estava em transformação no Brasil. Desde então, me
                especializei em musculação, condicionamento físico, reabilitação
                e preparação atlética.
              </p>
              <p>
                Já treinei atletas amadores, executivos, idosos e pessoas em
                reabilitação. Cada história é única, e é essa diversidade que me
                tornou o profissional que sou hoje — capaz de adaptar qualquer
                metodologia à sua realidade.
              </p>
              <p>
                Acredito que treinar é muito mais do que levantar pesos. É
                disciplina, consistência e a coragem de sair da zona de
                conforto todos os dias.
              </p>
            </motion.div>

            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.02 }}
              className="mt-8 inline-block rounded-full border border-mazza-lime/50 px-8 py-3 text-sm font-bold tracking-wider text-mazza-lime uppercase transition-colors hover:bg-mazza-lime hover:text-mazza-dark"
            >
              Agende uma Consulta
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-md">
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <img
                  src="/images/mazza-hero.png"
                  alt="Mazza no ambiente de treino"
                  className="h-auto w-full object-cover"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 12 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 6 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: "spring" }}
                className="absolute -top-6 -right-6 flex h-32 w-32 items-center justify-center rounded-full border-2 border-mazza-lime bg-mazza-charcoal shadow-2xl md:-right-10"
              >
                <div className="text-center">
                  <p className="font-display text-xs font-bold tracking-widest text-mazza-lime uppercase">
                    30 Anos
                  </p>
                  <p className="font-display text-[10px] leading-tight font-bold tracking-wider text-white uppercase">
                    Força & Poder
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
