import Reveal from "./Reveal";

const projects = [
  {
    category: "Produto SaaS",
    name: "Órbita",
    desc: "Plataforma de gestão financeira para freelancers, com painel de fluxo de caixa e emissão de cobranças recorrentes.",
    result: "+42% de ativação no onboarding após redesenho do fluxo inicial",
  },
  {
    category: "Landing Page",
    name: "Vento Norte — Lançamento",
    desc: "Página única para o lançamento de uma coleção de moda com produção local, com foco total em conversão.",
    result: "Taxa de conversão de 6,4% na campanha de lançamento",
  },
  {
    category: "Branding",
    name: "Salinas Cerâmica",
    desc: "Identidade visual e embalagens para um ateliê de cerâmica artesanal com produção limitada.",
    result: "Lista de espera formada em 3 semanas após o lançamento",
  },
  {
    category: "SaaS · Web Design",
    name: "Maré",
    desc: "Plataforma de reservas para pousadas independentes da Região dos Lagos, com painel de gestão próprio.",
    result: "+38% em reservas diretas no primeiro trimestre",
  },
];

export default function Projects() {
  return (
    <section
      id="projetos"
      className="mx-auto max-w-[1320px] px-5 py-[clamp(90px,12vw,150px)] sm:px-8"
    >
      <Reveal>
        <div className="eyebrow">Projetos</div>
      </Reveal>
      <Reveal delay={1}>
        <h2 className="mt-[18px] max-w-[18ch] font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold text-foam">
          Alguns lugares onde já colocamos a mão.
        </h2>
      </Reveal>
      <Reveal delay={2}>
        <p className="mt-4 max-w-[52ch] text-[14.5px] text-foam-dim">
          Produtos SaaS, landing pages e marcas — projetos ilustrativos, usados
          aqui para demonstrar a experiência. Espaço estruturado para receber
          cases reais.
        </p>
      </Reveal>

      <div className="mt-[50px]">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={((i % 3) as 0 | 1 | 2)}>
            <div className="group grid grid-cols-1 items-center gap-6 border-t border-white/10 py-11 last:border-b sm:grid-cols-[1fr_320px] sm:gap-10">
              <div className="order-2 sm:order-1">
                <span className="text-xs uppercase tracking-[0.14em] text-aqua">
                  {p.category}
                </span>
                <h3 className="mt-2.5 font-display text-[clamp(1.5rem,3.2vw,2.6rem)] font-semibold text-foam">
                  {p.name}
                </h3>
                <p className="mt-2.5 max-w-[48ch] text-[14.5px] text-foam-dim">
                  {p.desc}
                </p>
                <p className="mt-3.5 text-[13px] tracking-wide text-foam">
                  Resultado <span className="text-aqua">· {p.result}</span>
                </p>
              </div>
              <div className="relative order-1 h-[150px] overflow-hidden rounded-2xl bg-gradient-to-br from-teal700 to-bg-deep transition-transform duration-500 group-hover:-translate-y-1 sm:order-2 sm:h-[190px]">
                <div className="absolute inset-0 -translate-x-[60%] bg-gradient-to-r from-transparent via-aqua/20 to-transparent transition-transform duration-700 group-hover:translate-x-[60%]" />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
