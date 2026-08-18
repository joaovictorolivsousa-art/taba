import Reveal from "./Reveal";

const cards = [
  {
    title: "Fluidez",
    text: "Branding, produto e desenvolvimento acontecem na mesma mesa, ao mesmo tempo — não em uma fila de repasses onde a ideia original se perde a cada etapa.",
  },
  {
    title: "Profundidade",
    text: "Poucos projetos por vez. Isso significa tempo de sobra para testar, refazer e chegar em uma decisão que resista ao uso — não só à apresentação.",
  },
  {
    title: "Origem",
    text: "Trabalhamos com empresas que têm um lugar de onde vêm. Isso muda o que desenhamos: menos genérico, mais específico do seu contexto real.",
  },
];

export default function Differentiator() {
  return (
    <section
      id="diferencial"
      className="mx-auto max-w-[1320px] px-5 py-[clamp(90px,12vw,150px)] sm:px-8"
    >
      <Reveal>
        <div className="eyebrow">Diferencial</div>
      </Reveal>
      <Reveal delay={1}>
        <p className="mt-[22px] max-w-[26ch] font-display text-[clamp(1.4rem,2.6vw,2rem)] font-normal leading-[1.35] text-foam">
          Times de agência entregam <em className="not-italic text-aqua">um</em>{" "}
          serviço bem feito. Nós entregamos a{" "}
          <em className="not-italic text-aqua">continuidade</em> entre eles —
          a mesma decisão de marca chegando intacta no produto.
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={(i as 0 | 1 | 2)}>
            <h3 className="font-display text-[1.1rem] font-semibold text-aqua">
              {c.title}
            </h3>
            <p className="mt-3 text-sm text-foam-dim">{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
