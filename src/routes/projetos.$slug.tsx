import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, Ruler, Clock, MessageCircle } from "lucide-react";
import { projectBySlug, projects } from "@/lib/projects";
import { whatsappUrl } from "@/lib/contact";

export const Route = createFileRoute("/projetos/$slug")({
  loader: ({ params }) => {
    const project = projectBySlug[params.slug];
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Projeto não encontrado — KBO Sistemas" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { project } = loaderData;
    const title = `${project.title} — ${project.local} · KBO Sistemas`;
    return {
      meta: [
        { title },
        { name: "description", content: project.short },
        { property: "og:title", content: title },
        { property: "og:description", content: project.short },
        { property: "og:image", content: project.image },
        { name: "twitter:image", content: project.image },
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-bold">Projeto não encontrado</h1>
      <p className="mt-4 text-muted-foreground">
        Este case pode ter sido movido ou removido.
      </p>
      <Link
        to="/projetos"
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 font-semibold text-primary-foreground"
      >
        <ArrowLeft size={16} /> Ver todos os projetos
      </Link>
    </div>
  ),
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0">
          <img
            src={project.image}
            alt={project.title}
            width={1280}
            height={800}
            className="h-full w-full object-cover object-center opacity-30"
            style={{ objectPosition: "center 30%" }}
          />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
          <div className="absolute inset-0 bg-grid opacity-40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <Link to="/projetos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft size={14} /> Todos os projetos
          </Link>
          <div className="mt-6 text-xs uppercase tracking-[0.2em] text-primary">{project.type}</div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-foreground/80">{project.short}</p>

          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-6 border-t border-border/50 pt-6">
            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-1 text-primary" />
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Local</dt>
                <dd className="font-semibold">{project.local}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Ruler size={16} className="mt-1 text-primary" />
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Área</dt>
                <dd className="font-semibold">{project.area}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock size={16} className="mt-1 text-primary" />
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Período</dt>
                <dd className="font-semibold">{project.periodo}</dd>
              </div>
            </div>
          </dl>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-3">
          <div className="overflow-hidden rounded-3xl border border-border/70 shadow-[var(--shadow-elevated)]">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              decoding="async"
              width={1280}
              height={800}
              className="w-full object-cover object-center"
              style={{ objectPosition: "center 30%" }}
            />
          </div>

          <h2 className="mt-10 font-display text-2xl font-bold">Escopo executado</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.scope.map((b: string) => (
              <li key={b} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                <span className="text-sm">{b}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-10 font-display text-2xl font-bold">Diferenciais na execução</h2>
          <ul className="mt-5 space-y-3">
            {project.diferenciais.map((d: string) => (
              <li key={d} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                <span className="text-sm">{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-2">
          <div className="sticky top-24 rounded-2xl border border-primary/30 bg-[color:var(--surface)] p-6 shadow-[var(--shadow-elevated)]">
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Projeto similar?</div>
            <h3 className="mt-3 font-display text-2xl font-bold">
              Vamos dimensionar a sua obra.
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Conte o escopo e as metragens — retornamos com um orçamento técnico.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                to="/orcamento"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)] hover:brightness-110"
              >
                Solicitar orçamento
                <ArrowRight size={16} />
              </Link>
              <a
                href={whatsappUrl(`Olá KBO Sistemas! Quero conversar sobre um projeto similar a "${project.title}".`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background/40 px-4 py-3 font-semibold hover:bg-background/70"
              >
                <MessageCircle size={16} /> WhatsApp direto
              </a>
            </div>
          </div>
        </aside>
      </section>

      <section className="border-t border-border/60 bg-[color:var(--surface)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl font-bold">Outros projetos</h2>
            <Link to="/projetos" className="text-sm text-primary hover:underline">Ver todos</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((p) => (
              <Link
                key={p.slug}
                to="/projetos/$slug"
                params={{ slug: p.slug }}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary/60"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs uppercase tracking-widest text-primary">{p.type}</div>
                  <h3 className="mt-1 font-display font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.local} · {p.area} · {p.periodo}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}