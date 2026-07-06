import { Marquee } from "./ui/marquee";

const items = [
  "PODER",
  "FORÇA",
  "DISCIPLINA",
  "RESULTADO",
  "TRANSFORMAÇÃO",
  "ELITE COACHING",
];

export function MarqueeSection() {
  return <Marquee items={items} />;
}
