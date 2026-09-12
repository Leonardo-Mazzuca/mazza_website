import { motion } from "framer-motion";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MovingBorder } from "./ui/hero-highlight";
import {
  INSTAGRAM_URL,
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
} from "../lib/constants";

export function Contact() {
  return (
    <section id="contato" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-mazza-royal/5 to-transparent" />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl font-black tracking-tight uppercase md:text-6xl"
        >
          Pronto Para{" "}
          <span className="text-gradient-lime">Transformar</span> Seu Corpo?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-6 max-w-xl text-lg text-neutral-400"
        >
          Entre em contato agora e comece sua jornada com quem tem 30 anos de
          experiência em aulas, treinamento desportivo e aeróbica competitiva.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row"
        >
          <MovingBorder
            as="a"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            containerClassName="w-auto"
            className="flex items-center gap-3 bg-mazza-lime px-8 py-3 text-mazza-dark"
          >
            <FaWhatsapp size={22} />
            <span className="font-bold tracking-wider uppercase">
              WhatsApp — {WHATSAPP_DISPLAY}
            </span>
          </MovingBorder>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold tracking-wider uppercase transition-all hover:border-mazza-lime/50 hover:text-mazza-lime"
          >
            <FaInstagram size={20} />
            @antoniocarlosmazzuca
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-mazza-charcoal py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <p className="font-display text-xl font-black tracking-tighter">
            MAZZA
          </p>
          <p className="mt-1 text-sm text-neutral-500">
            Aulas & Treinamento Desportivo — 30 anos de excelência
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-neutral-400 transition-all hover:border-mazza-lime/50 hover:text-mazza-lime"
          >
            <FaInstagram size={18} />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-neutral-400 transition-all hover:border-mazza-lime/50 hover:text-mazza-lime"
          >
            <FaWhatsapp size={18} />
          </a>
        </div>

        <p className="text-sm text-neutral-600">
          © {new Date().getFullYear()} Antonio Carlos Mazza. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
