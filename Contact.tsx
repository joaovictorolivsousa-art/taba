"use client";

import { useState, FormEvent } from "react";
import Reveal from "./Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Wire this up to your form handler / API route / email service.
    setSent(true);
  }

  const inputClass =
    "w-full border-b border-white/10 bg-transparent px-0.5 py-2.5 text-[15px] text-foam transition-colors duration-300 focus:border-aqua focus:outline-none";
  const labelClass =
    "mb-2 block text-xs uppercase tracking-[0.08em] text-foam-dim";

  return (
    <section
      id="contato"
      className="mx-auto max-w-[1320px] px-5 py-[clamp(90px,12vw,150px)] sm:px-8"
    >
      <div className="grid grid-cols-1 gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div>
          <Reveal>
            <div className="eyebrow">Contato</div>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-[18px] max-w-[12ch] font-display text-[clamp(1.8rem,3vw,2.6rem)] font-semibold text-foam">
              Conte o que precisa existir.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-5 max-w-[40ch] text-[15px] text-foam-dim">
              Respondemos em até 2 dias úteis. Se preferir algo mais direto,
              fale com a gente pelo WhatsApp.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <a
              href="https://wa.me/5522900000000"
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 px-5 py-3 text-[13px] transition-colors duration-300 hover:border-aqua hover:text-aqua"
            >
              Falar no WhatsApp →
            </a>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <form onSubmit={handleSubmit} className="max-w-xl">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="nome" className={labelClass}>
                  Nome
                </label>
                <input id="nome" name="nome" type="text" required className={inputClass} />
              </div>
              <div>
                <label htmlFor="empresa" className={labelClass}>
                  Empresa
                </label>
                <input id="empresa" name="empresa" type="text" className={inputClass} />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input id="email" name="email" type="email" required className={inputClass} />
              </div>
              <div>
                <label htmlFor="orcamento" className={labelClass}>
                  Orçamento aproximado (opcional)
                </label>
                <input
                  id="orcamento"
                  name="orcamento"
                  type="text"
                  placeholder="Ex: R$ 8.000 – R$ 15.000"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="necessidade" className={labelClass}>
                O que você precisa?
              </label>
              <textarea
                id="necessidade"
                name="necessidade"
                required
                rows={3}
                className={`${inputClass} resize-y`}
              />
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-aqua px-[26px] py-[15px] font-display text-sm font-semibold text-bg-deep transition-transform duration-400 hover:-translate-y-0.5"
            >
              Começar conversa <span>→</span>
            </button>
            <p className="mt-3.5 text-xs text-foam-dim">
              {sent && "Mensagem recebida. Retornamos em breve."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
