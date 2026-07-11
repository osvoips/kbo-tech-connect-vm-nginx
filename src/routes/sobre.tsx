import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { services } from "@/lib/services";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre a KBO Sistemas — Engenharia em TI, Elétrica e Automação" },
      {
        name: "description",
        content:
          "Conheça a KBO Sistemas: engenharia especializada em automação industrial e predial, elétrica, telecom, SDAI e manutenção residencial.",
      },
    ],
  }),
  component: SobrePage,
});

function SobrePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="text-xs uppercase tracking-[0.2em] text-primary">Sobre nós</div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Engenharia técnica para operações que <span className="text-gradient-brand">não podem parar</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-foreground/80">
            A KBO Sistemas nasceu para atender empresas e residências que exigem instalações
            seguras, documentadas e feitas com padrão de engenharia — em automação, elétrica,
            telecom, SDAI e manutenção.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-bold">Nossa força</h2>
          <p className="mt-4 text-muted-foreground">
            Somos especializados em cada uma das áreas em que atuamos. Isso significa que ao
            contratar a KBO, você tem à disposição uma equipe técnica que projeta, executa e
            mantém — do painel de comando ao último ponto de rede.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Foco em empresas que dependem da continuidade operacional",
              "Projetos com documentação técnica e ART quando aplicável",
              "Materiais homologados e rastreáveis",
              "Manutenção preventiva e atendimento de emergência",
            ].map((it) => (
              <li key={it} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 shrink-0 text-primary" size={18} />
                <span className="text-sm">{it}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-card p-8">
          <h3 className="font-display text-xl font-semibold">Nossas frentes</h3>
          <ul className="mt-5 divide-y divide-border">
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
    </>
  );
}