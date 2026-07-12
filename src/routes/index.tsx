import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Cpu,
  Zap,
  Network,
  ShieldAlert,
  Shield,
  Home,
  CheckCircle2,
  MapPin,
  Ruler,
  Clock,
  Handshake,
} from "lucide-react";
import heroAsset from "@/assets/kbo-banner.png";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";
import { whatsappUrl, PHONE_PRIMARY_DISPLAY } from "@/lib/contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KBO Sistemas — Tecnologia que transforma seu negócio" },
      {
        name: "description",
        content:
          "Execução e integração de sistemas elétricos e especiais: elétrica, sistemas especiais (CFTV, controle de acesso, redes), automação e telecom, com alto padrão de acabamento.",
      },
      {
        property: "og:title",
        content: "KBO Sistemas — Tecnologia que transforma seu negócio",
      },
      {
        property: "og:description",
        content:
          "Elétrica, sistemas especiais, automação e telecom com padrão de engenharia. Conexão · Confiança · Resultados.",
      },
    ],
  }),
  component: Index,
});

const iconMap = {
  cpu: Cpu,
  zap: Zap,
  network: Network,
  "shield-alert": ShieldAlert,
  shield: Shield,
  home: Home,
};

function Index() {
  const featuredServices = services.filter((s) => s.featured);
  const otherServices = services.filter((s) => !s.featured);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroAsset}
            alt="KBO Sistemas — Tecnologia que transforma o seu negócio"
            className="h-full w-full object-cover object-center opacity-60"
            style={{ objectPosition: "center 25%" }}
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
          <div className="absolute inset-0 bg-grid opacity-40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Execução e integração de sistemas
          </div>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Tecnologia que <span className="text-gradient-brand">transforma</span> o seu negócio.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/80">
            Elétrica, sistemas especiais, automação e telecom — execução e integração com
            organização, segurança e alto padrão de acabamento.
            <span className="mt-2 block text-sm font-semibold uppercase tracking-widest text-primary/90">
              Conexão · Confiança · Resultados
            </span>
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
              ["4", "áreas do portfólio"],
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

      {/* SERVIÇOS PRINCIPAIS */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-primary">O que fazemos</div>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold sm:text-4xl">
              Elétrica · Sistemas Especiais · Automação · Telecom.
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Quatro frentes que se integram no mesmo projeto — do lançamento de cabos ao
            comissionamento — com organização, segurança e alto padrão de acabamento.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((s) => {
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
                    decoding="async"
                    width={1280}
                    height={800}
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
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

        {otherServices.length > 0 && (
          <div className="mt-16 rounded-2xl border border-border bg-card/40 p-6 sm:p-8">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-primary">
                Serviços complementares
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold">
                Também atendemos em áreas correlatas.
              </h3>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {otherServices.map((s) => {
                const Icon = iconMap[s.icon as keyof typeof iconMap] ?? Cpu;
                return (
                  <Link
                    key={s.slug}
                    to="/servicos/$slug"
                    params={{ slug: s.slug }}
                    className="group flex items-start gap-4 rounded-2xl border border-border/70 bg-background/70 p-4 transition hover:border-primary/50"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary/15 text-primary">
                      <Icon size={18} />
                    </span>
                    <div className="flex-1">
                      <div className="font-semibold">{s.title}</div>
                      <div className="mt-1 text-xs text-muted-foreground">{s.tagline}</div>
                    </div>
                    <ArrowRight
                      size={16}
                      className="mt-1 shrink-0 text-primary transition group-hover:translate-x-1"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* PROJETOS EM DESTAQUE */}
      <section className="border-y border-border/60 bg-[color:var(--surface)]/95">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-primary">Portfólio</div>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold sm:text-4xl">
                Algumas das obras executadas pela KBO.
              </h2>
            </div>
            <Link
              to="/projetos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Ver todos os projetos <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {projects.map((p) => (
              <Link
                key={p.slug}
                to="/projetos/$slug"
                params={{ slug: p.slug }}
                className="group overflow-hidden rounded-2xl border border-border/70 bg-card transition hover:border-primary/60 hover:shadow-[var(--shadow-elevated)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    width={1280}
                    height={800}
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs uppercase tracking-widest text-primary">{p.type}</div>
                  <h3 className="mt-1 font-display font-semibold">{p.title}</h3>
                  <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={11} className="text-primary" />
                      {p.local}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Ruler size={11} className="text-primary" />
                      {p.area}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} className="text-primary" />
                      {p.periodo}
                    </span>
                  </dl>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PILARES / WHY */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Por que a KBO</div>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Padrão KBO em cada obra.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Trabalhamos com clientes que não podem improvisar — indústrias, laboratórios,
              corporativo e edifícios residenciais de alto padrão que exigem instalações seguras,
              documentadas e com acabamento impecável.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              "Segurança — foco em normas e boas práticas",
              "Qualidade — alto padrão de acabamento",
              "Tecnologia — soluções integradas",
              "Compromisso — entrega no prazo",
              "Foco na execução — planejamento em todas as etapas",
              "Equipe qualificada — profissionais experientes em campo",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-4"
              >
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PARCEIRO ESTRATÉGICO */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 sm:p-12">
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-10">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
              <Handshake size={26} />
            </span>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-[0.2em] text-primary">
                Parceiro estratégico
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Fujitec Tecnologia
              </h2>
              <p className="mt-3 max-w-3xl text-muted-foreground">
                A KBO atua em parceria com a Fujitec, referência em operações offshore e projetos
                de alta complexidade. Com atuações complementares, unimos expertise e ampliamos
                nossa capacidade de entrega em soluções de elétrica e sistemas especiais, com
                eficiência e alto padrão de qualidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-background to-background p-10 shadow-[var(--shadow-elevated)] sm:p-16">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Vamos dimensionar o seu projeto?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Conte o que você precisa e retornamos com um orçamento técnico. Atendimento
                consultivo, sem compromisso.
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