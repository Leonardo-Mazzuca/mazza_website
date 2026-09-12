import { motion } from "framer-motion";
import { IconArrowRight } from "@tabler/icons-react";
import { Spotlight } from "./ui/spotlight";
import { BackgroundBeams } from "./ui/background-beams";
import { Highlight } from "./ui/hero-highlight";
import { WHATSAPP_URL } from "../lib/constants";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen overflow-hidden bg-mazza-dark pt-24"
    >
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#c8f542" />
      <BackgroundBeams />
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 py-16 lg:flex-row lg:gap-8 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-6"
          >
            <p className="font-display text-2xl font-bold tracking-wide text-white md:text-3xl lg:text-4xl">
              Antonio Carlos Mazzuca
            </p>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="mt-3 inline-block rounded-full bg-mazza-lime px-4 py-1.5 text-xs font-bold tracking-widest text-mazza-dark uppercase md:text-sm"
            >
              Professor
            </motion.span>
          </motion.div>

          <h1 className="font-display text-4xl leading-[1.1] font-black tracking-tight uppercase md:text-5xl lg:text-6xl">
            30 Anos de{" "}
            <Highlight>
              <span className="text-mazza-lime">Experiência</span>
            </Highlight>{" "}
            em Aulas e Treinamento Desportivo
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400"
          >
            Bi-campeão nacional como treinador de aeróbica competitiva.
            Três décadas dedicadas a transformar vidas por meio de aulas em
            grupo, treinamento desportivo e coaching de alta performance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-full bg-mazza-lime px-8 py-4 text-sm font-bold tracking-wider text-mazza-dark uppercase transition-all hover:bg-mazza-lime-dark hover:shadow-[0_0_30px_rgba(200,245,66,0.3)]"
            >
              Comece Agora
              <IconArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#sobre"
              className="rounded-full border border-white/20 px-8 py-4 text-sm font-semibold tracking-wider text-white uppercase transition-all hover:border-mazza-lime/50 hover:text-mazza-lime"
            >
              Conheça o Mazza
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative flex-1"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-mazza-lime/20 via-mazza-royal/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10">
              <img
                src="/images/mazza-hero.png"
                alt="Antonio Carlos Mazzuca - Ex-atleta de Aeróbica de Competição"
                className="h-auto w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mazza-dark/80 via-transparent to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, rotate: -10 }}
              animate={{ opacity: 1, rotate: -6 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -right-4 -bottom-4 rounded-full border border-mazza-lime/30 bg-mazza-charcoal px-6 py-4 shadow-2xl md:-right-8 md:-bottom-8"
            >
              <p className="font-display text-center text-3xl font-black text-mazza-lime">
                30+
              </p>
              <p className="text-center text-xs tracking-wider text-neutral-400 uppercase">
                Anos em Aulas & Treino
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
