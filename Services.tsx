"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const services = [
  {
    tag: "Marca",
    name: "Branding",
    desc: "Nome, sistema visual, voz e os critérios que sustentam decisões de design depois que a gente já foi embora. Marca não é logo — é o que permite reconhecer algo mesmo quando ele muda.",
  },
  {
    tag: "Interface",
    name: "Web Design",
    desc: "Layout, tipografia e hierarquia pensados para uma tela específica, não para um template genérico. Cada projeto define sua própria gramática visual.",
  },
  {
    tag: "Produto",
    name: "SaaS & Produtos Digitais",
    desc: "Planejamento de produto, fluxos de onboarding, painéis e lógica de assinatura. Desenhamos e construímos o software, não só a tela de apresentação dele.",
  },
  {
    tag: "Conversão",
    name: "Landing Pages",
    desc: "Páginas de alta conversão para lançamento, captação e campanhas — com estrutura pensada para CRO desde o wireframe, não só no design final.",
  },
  {
    tag: "Código",
    name: "Desenvolvimento",
    desc: "Código de produção, performático e componentizado — do site institucional ao produto com lógica própria. Construímos para durar, não para lançar e esquecer.",
  },
  {
    tag: "Direção",
    name: "Estratégia & Direção Criativa",
    desc: "Posicionamento, tom de voz e curadoria visual alinhados a um mesmo objetivo de negócio, para que cada peça pareça vinda do mesmo lugar.",
  },
];

export default function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="servicos"
      className="mx-auto max-w-[1320px] px-5 py-[clamp(90px,12vw,150px)] sm:px-8"
    >
      <Reveal>
        <div className="eyebrow">O que fazemos</div>
      </Reveal>

      <div className="mt-9">
        {services.map((s, i) => {
          const open = openIndex === i;
          return (
            <div
              key={s.name}
              onClick={() => setOpenIndex(open ? null : i)}
              className="grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-6 border-t border-white/10 py-[30px] last:border-b"
            >
              <span className="font-display text-[13px] tracking-wide text-foam-dim">
                {s.tag}
              </span>
              <span
                className={`font-display text-[clamp(1.4rem,3.4vw,2.4rem)] font-medium transition-all duration-300 ${
                  open ? "translate-x-1.5 text-aqua" : "text-foam"
                }`}
              >
                {s.name}
              </span>
              <span className="relative h-[18px] w-[18px]">
                <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-foam" />
                <span
                  className={`absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-foam transition-transform duration-300 ${
                    open ? "rotate-90 opacity-0" : ""
                  }`}
                />
              </span>
              <p
                className={`col-span-3 max-w-[60ch] overflow-hidden text-sm text-foam-dim transition-all duration-500 ${
                  open ? "max-h-[200px] pt-3.5 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {s.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
