import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Target, Compass, Sparkles, Handshake } from "lucide-react";
import { services } from "@/lib/services";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre a KBO Sistemas — Missão, propósito e valores" },
      {
        name: "description",
        content:
          "Conheça a KBO Sistemas: soluções completas em automação, elétrica, sistemas especiais e telecom com foco em qualidade, segurança e eficiência.",
      },
      { property: "og:title", content: "Sobre a KBO Sistemas" },
      {
        property: "og:description",
        content:
          "Missão, propósito, valores e parceiros da KBO Sistemas — engenharia em elétrica, sistemas especiais, automação e telecom.",
      },
    ],
  }),
  component: SobrePage,
});

const VALORES = [
  "Qualidade",
  "Responsabilidade",
  "Comprometimento",
  "Organização",
  "Segurança",
  "Inovação",
];

function SobrePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="text-xs uppercase tracking-[0.2em] text-primary">Quem somos</div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Confiança, qualidade e eficiência em <span className="text-gradient-brand">cada detalhe</span>.
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-foreground/80">
            A KBO Sistemas é uma empresa especializada em oferecer soluções completas nas áreas
            de automação, elétrica e telecom. Atuamos com foco em qualidade, segurança e
            eficiência, desenvolvendo projetos sob medida para atender às necessidades de cada
            cliente. Nosso compromisso é entregar serviços com organização, responsabilidade e
            excelência técnica, contribuindo para o sucesso de empresas, indústrias e projetos
            de diversos portes.
          </p>
        </div>
      </section>

      {/* MISSÃO / PROPÓSITO / VALORES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-8">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-primary/15 text-primary">
              <Target size={20} />
            </span>
            <h2 className="mt-5 font-display text-xl font-semibold">Missão</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Entregar soluções técnicas com segurança, inovação e excelência, contribuindo para
              a eficiência e o crescimento dos nossos clientes.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-primary/15 text-primary">
              <Compass size={20} />
            </span>
            <h2 className="mt-5 font-display text-xl font-semibold">Propósito</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Transformar necessidade em solução, com compromisso, qualidade e visão técnica em
              cada projeto.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-primary/15 text-primary">
              <Sparkles size={20} />
            </span>
            <h2 className="mt-5 font-display text-xl font-semibold">Valores</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {VALORES.map((v) => (
                <li
                  key={v}
                  className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                >
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PILARES */}
      <section className="border-y border-border/60 bg-[color:var(--surface)]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-xs uppercase tracking-[0.2em] text-primary">Padrão KBO</div>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Excelência em cada etapa do projeto.
          </h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Atuamos com excelência na implantação e implementação de sistemas elétricos e
            especiais, entregando qualidade, segurança e tecnologia em todas as etapas.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Segurança", "Projetos executados com foco em normas e segurança."],
              ["Qualidade", "Alto padrão de acabamento e materiais."],
              ["Tecnologia", "Soluções modernas e integradas para cada necessidade."],
              ["Compromisso", "Entrega no prazo, com eficiência e responsabilidade."],
              ["Foco na execução", "Organização e planejamento em todas as etapas."],
              ["Equipe qualificada", "Profissionais capacitados e experientes em campo."],
              ["Padrão KBO", "Compromisso com a excelência e a satisfação do cliente."],
              ["Conexão · Confiança · Resultados", "O que a KBO entrega em cada obra."],
            ].map(([title, desc]) => (
              <li key={title} className="rounded-xl border border-border bg-background/60 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                  <div>
                    <div className="font-semibold">{title}</div>
                    <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FRENTES */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-primary">Nossa atuação</div>
          <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
            Quatro frentes principais, integradas.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Somos especializados em cada uma das áreas em que atuamos — do painel de comando ao
            último ponto de rede. Isso significa que ao contratar a KBO, você tem à disposição
            uma equipe técnica que projeta, executa e mantém.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-8">
          <ul className="divide-y divide-border">
            {services.map((s) => (
              <li key={s.slug} className="py-3">
                <Link
                  to="/servicos/$slug"
                  params={{ slug: s.slug }}
                  className="flex items-center justify-between gap-3 hover:text-primary"
                >
                  <span className="font-medium">{s.title}</span>
                  <span className="text-xs text-muted-foreground">→</span>
                </Link>
                <p className="mt-1 text-xs text-muted-foreground">{s.tagline}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PARCEIRO */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-card p-10">
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-10">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
              <Handshake size={26} />
            </span>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-[0.2em] text-primary">Parceiro estratégico</div>
              <h2 className="mt-2 font-display text-2xl font-bold">Fujitec Tecnologia</h2>
              <p className="mt-3 max-w-3xl text-muted-foreground">
                Parceria com a Fujitec, referência em operações offshore e projetos de alta
                complexidade. Com atuações complementares, unimos expertise e ampliamos a
                capacidade de entrega em elétrica e sistemas especiais.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}