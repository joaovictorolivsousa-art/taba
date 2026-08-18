import Reveal from "./Reveal";

export default function Manifesto() {
  return (
    <section
      id="manifesto"
      className="mx-auto max-w-[1320px] px-5 py-[clamp(90px,12vw,150px)] sm:px-8"
    >
      <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-[0.7fr_1.3fr] md:gap-[60px]">
        <Reveal>
          <div className="eyebrow">Manifesto</div>
        </Reveal>

        <div>
          <Reveal delay={1}>
            <h2 className="max-w-[14ch] font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.05] text-foam">
              Tabá é aldeia. Aldeia é gente diferente construindo algo em
              comum.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-[18px] max-w-[56ch] text-[clamp(15px,1.4vw,17px)] text-foam-dim">
              Não existe aldeia de uma pessoa só. Existe porque alguém chegou
              depois de outro alguém, trouxe um jeito diferente de fazer as
              coisas, e ficou. É assim que nasce identidade: não por decreto,
              mas por convivência.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-[18px] max-w-[56ch] text-[clamp(15px,1.4vw,17px)] text-foam-dim">
              Trabalhamos do mesmo jeito. Um projeto entra na TABÁ como uma
              ideia solta — um site, um produto, uma página que precisa
              converter — e sai como marca, interface e código, porque passou
              por gente de disciplinas diferentes que discordou, ajustou e
              concordou em algum lugar no meio do caminho.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <p className="mt-[18px] max-w-[56ch] text-[15px] font-normal text-foam">
              O resultado carrega menos da nossa assinatura e mais da sua. É
              assim que preferimos.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
