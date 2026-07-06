import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

const testimonials = [
  {
    quote:
      "Treino com o Mazza há 3 anos e os resultados falam por si. Ele entende exatamente o que cada pessoa precisa. Profissionalismo e dedicação incomparáveis.",
    name: "Ricardo M.",
    title: "Executivo, 52 anos",
  },
  {
    quote:
      "Depois de uma lesão no joelho, achei que nunca mais voltaria a treinar pesado. O Mazza montou um programa de reabilitação que me devolveu a confiança e a força.",
    name: "Fernanda L.",
    title: "Advogada, 38 anos",
  },
  {
    quote:
      "30 anos de experiência não é só um número. É a diferença entre um treino genérico e um plano que realmente funciona. Recomendo de olhos fechados.",
    name: "Carlos A.",
    title: "Empresário, 45 anos",
  },
  {
    quote:
      "O acompanhamento online do Mazza é impecável. Planilhas detalhadas, vídeos explicativos e ele sempre disponível no WhatsApp. Resultado garantido.",
    name: "Juliana S.",
    title: "Designer, 29 anos",
  },
  {
    quote:
      "Comecei aos 60 anos com medo de me machucar. O Mazza me mostrou que nunca é tarde. Hoje me sinto mais forte e disposto do que aos 40.",
    name: "Roberto P.",
    title: "Aposentado, 63 anos",
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="font-display mb-4 text-center text-4xl font-black tracking-tight uppercase md:text-5xl">
          O Que Dizem Meus Alunos
        </h2>
        <p className="mx-auto mb-12 max-w-lg text-center text-neutral-400">
          Mais de mil histórias de transformação. Veja o que quem treina comigo
          tem a dizer.
        </p>
      </div>
      <InfiniteMovingCards items={testimonials} direction="left" speed="slow" />
    </section>
  );
}
