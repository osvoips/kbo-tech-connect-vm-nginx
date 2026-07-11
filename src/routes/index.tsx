import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, Zap, Network, ShieldAlert, Home, CheckCircle2 } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { services } from "@/lib/services";
import { whatsappUrl, PHONE_PRIMARY_DISPLAY } from "@/lib/contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KBO Sistemas — Engenharia em Automação, Elétrica, Telecom e SDAI" },
      {
        name: "description",
        content:
          "Empresa de engenharia especializada em automação industrial e predial, sistemas elétricos, telecom, SDAI e manutenção residencial. Solicite seu orçamento pelo WhatsApp.",
      },
    ],
  }),
  component: Index,
});

const iconMap = { cpu: Cpu, zap: Zap, network: Network, "shield-alert": ShieldAlert, home: Home };

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Sala de controle industrial da KBO Sistemas"
            width={1920}
            height={1080}
            className="h-full w-full object-cover opacity-40"
          />
          <div
            className="absolute inset-0"
            style={{ background: "var(--gradient-hero)" }}
          />
          <div className="absolute inset-0 bg-grid opacity-40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Engenharia & Serviços de TI
          </div>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Sistemas que <span className="text-gradient-brand">operam</span> quando a sua operação não pode parar.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/80">
            Automação industrial e predial, sistemas elétricos, telecom, SDAI e manutenção residencial —
            do projeto ao comissionamento, entregues com rigor técnico por engenheiros e técnicos da KBO Sistemas.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/orcamento"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:brightness-110"
            >
              Solicitar orçamento
              <ArrowRight size={18} />
            </Link>
            <a
              href={whatsappUrl("Olá KBO Sistemas! Quero conversar sobre um projeto.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background/40 px-6 py-3 font-semibold backdrop-blur hover:bg-background/70"
            >
              WhatsApp {PHONE_PRIMARY_DISPLAY}
            </a>
          </div>

          <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-6 border-t border-border/50 pt-8 sm:grid-cols-4">
            {[
              ["5", "áreas de atuação"],
              ["100%", "normas ABNT/NR"],
              ["24/7", "atendimento crítico"],
              ["SP+RJ", "cobertura"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="font-display text-3xl font-bold text-primary">{k}</dt>
                <dd className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-primary">O que fazemos</div>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold sm:text-4xl">
              Cinco frentes de engenharia sob o mesmo padrão técnico.
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Projetamos, instalamos e mantemos. Nossa força é entregar o serviço completo, em cada área,
            para empresas que dependem da continuidade operacional.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap] ?? Cpu;
            return (
              <Link
                key={s.slug}
                to="/servicos/$slug"
                params={{ slug: s.slug }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary/60 hover:shadow-[var(--shadow-elevated)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-md bg-primary text-primary-foreground shadow-[var(--shadow-glow)]">
                    <Icon size={18} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Ver detalhes
                    <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* WHY */}
      <section className="border-y border-border/60 bg-[color:var(--surface)]">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Por que a KBO</div>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Serviço técnico, entregue como projeto de engenharia.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Trabalhamos com clientes que não podem improvisar: indústrias, prédios comerciais,
              condomínios e residências que exigem instalações seguras, documentadas e confiáveis.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              "Equipe técnica certificada (NR-10, NR-35)",
              "Projetos com ART e documentação completa",
              "Materiais homologados e rastreáveis",
              "Atendimento emergencial 24/7",
              "Contratos de manutenção preventiva",
              "Cobertura SP e RJ",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-4">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-background to-background p-10 sm:p-16">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Vamos dimensionar o seu projeto?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Conte o que você precisa e retornamos com um orçamento técnico. Atendimento consultivo,
                sem compromisso.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/orcamento"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)] hover:brightness-110"
              >
                Enviar solicitação
                <ArrowRight size={18} />
              </Link>
              <a
                href={whatsappUrl("Olá KBO Sistemas! Preciso de um orçamento.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 font-semibold hover:bg-secondary"
              >
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
