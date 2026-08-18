import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="sobre"
      className="mx-auto max-w-[1320px] px-5 py-[clamp(90px,12vw,150px)] sm:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <div className="relative h-[240px] overflow-hidden rounded-[18px] bg-[radial-gradient(60%_60%_at_30%_20%,rgba(127,231,196,0.16),transparent_60%),linear-gradient(200deg,#123B3C,#030B0A)] md:h-[340px]">
            <span className="ripple-ring absolute left-1/2 top-1/2 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-aqua/35" />
            <span
              className="ripple-ring absolute left-1/2 top-1/2 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-aqua/35"
              style={{ animationDelay: "1.6s" }}
            />
            <span
              className="ripple-ring absolute left-1/2 top-1/2 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-aqua/35"
              style={{ animationDelay: "3.2s" }}
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <div className="eyebrow">Sobre a TABÁ</div>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-[18px] max-w-[16ch] font-display text-[clamp(1.8rem,3vw,2.6rem)] font-semibold text-foam">
              Nascemos numa cidade cercada de água por três lados.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-5 max-w-[48ch] text-[15px] text-foam-dim">
              São Pedro da Aldeia fica entre duas lagoas na Região dos Lagos,
              no Rio de Janeiro. Cidade pequena, movimento constante de gente
              que chega e gente que fica — igual toda aldeia que dá certo.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-3.5 max-w-[48ch] text-[15px] text-foam-dim">
              A TABÁ começou nesse contexto: um lugar onde ninguém trabalha
              isolado, porque não tem espaço pra isso. Hoje atendemos empresas
              de fora da região, mas seguimos com a mesma lógica — projeto bom
              se constrói em conjunto, não em silêncio.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
