import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Ruler, Clock } from "lucide-react";
import { projects } from "@/lib/projects";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { title: "Projetos executados — KBO Sistemas" },
      {
        name: "description",
        content:
          "Cases reais executados pela KBO Sistemas em elétrica, sistemas especiais, automação e telecom — laboratórios, corporativo e residencial de alto padrão.",
      },
      { property: "og:title", content: "Projetos executados — KBO Sistemas" },
      {
        property: "og:description",
        content:
          "Cases reais em elétrica, sistemas especiais, automação e telecom executados pela KBO Sistemas.",
      },
    ],
  }),
  component: ProjetosPage,
});

function ProjetosPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-xs uppercase tracking-[0.2em] text-primary">Portfólio técnico</div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Algumas das obras <span className="text-gradient-brand">executadas</span> pela KBO Sistemas.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-foreground/80">
            Soluções completas em sistemas elétricos e especiais, com excelência em cada detalhe —
            do laboratório em ambiente controlado ao edifício residencial de alto padrão.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <Link
              key={p.slug}
              to="/projetos/$slug"
              params={{ slug: p.slug }}
              className="group overflow-hidden rounded-3xl border border-border/70 bg-card transition hover:border-primary/60 hover:shadow-[var(--shadow-elevated)]"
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
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <div className="absolute left-4 top-4 rounded-md bg-primary/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary-foreground">
                  Case KBO Sistemas
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs uppercase tracking-widest text-primary">{p.type}</div>
                <h3 className="mt-2 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.short}</p>
                <dl className="mt-5 grid grid-cols-3 gap-2 text-xs">
                  <div className="flex items-start gap-1.5">
                    <MapPin size={12} className="mt-0.5 text-primary" />
                    <span className="text-muted-foreground">{p.local}</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Ruler size={12} className="mt-0.5 text-primary" />
                    <span className="text-muted-foreground">{p.area}</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Clock size={12} className="mt-0.5 text-primary" />
                    <span className="text-muted-foreground">{p.periodo}</span>
                  </div>
                </dl>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Ver case
                  <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}