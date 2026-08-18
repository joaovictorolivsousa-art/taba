import Reveal from "./Reveal";

const steps = [
  {
    num: "01",
    title: "Imersão",
    desc: "Entramos no contexto do negócio antes de propor qualquer coisa: histórico, público, concorrência e o problema que motivou o pedido.",
  },
  {
    num: "02",
    title: "Estratégia",
    desc: "Definimos posicionamento e critérios de decisão — o que o projeto precisa comunicar, converter ou resolver, e o que ele precisa evitar.",
  },
  {
    num: "03",
    title: "Conceito",
    desc: "A ideia central ganha forma visual: direção de arte, tipografia, sistema de cor e o tom de voz da marca ou do produto.",
  },
  {
    num: "04",
    title: "Construção",
    desc: "Design de interface e desenvolvimento acontecem em paralelo, com testes constantes em dispositivos reais.",
  },
  {
    num: "05",
    title: "Lançamento",
    desc: "Entrega, documentação de uso e acompanhamento das primeiras semanas no ar — para ajustar com dado real, não só suposição.",
  },
];

export default function Process() {
  return (
    <section
      id="processo"
      className="mx-auto max-w-[1320px] px-5 py-[clamp(90px,12vw,150px)] sm:px-8"
    >
      <Reveal>
        <div className="eyebrow">Processo</div>
      </Reveal>
      <Reveal delay={1}>
        <h2 className="mt-[18px] max-w-[16ch] font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold text-foam">
          Como um projeto ganha forma aqui dentro.
        </h2>
      </Reveal>

      <div className="mt-14 border-t border-white/10">
        {steps.map((s, i) => (
          <Reveal key={s.num} delay={((i % 3) as 0 | 1 | 2)} className="relative">
            <div className="grid grid-cols-[70px_1fr] gap-7 border-b border-white/10 py-8">
              <div className="pt-1.5 font-display text-[13px] text-aqua">
                {s.num}
              </div>
              <div>
                <h3 className="font-display text-[clamp(1.2rem,2.6vw,1.8rem)] font-medium text-foam">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-[52ch] text-sm text-foam-dim">
                  {s.desc}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
