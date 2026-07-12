import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { serviceBySlug, services } from "@/lib/services";
import { whatsappUrl } from "@/lib/contact";

export const Route = createFileRoute("/servicos/$slug")({
  loader: ({ params }) => {
    const service = serviceBySlug[params.slug];
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Serviço não encontrado — KBO Sistemas" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { service } = loaderData;
    const title = `${service.title} — KBO Sistemas`;
    return {
      meta: [
        { title },
        { name: "description", content: service.short },
        { property: "og:title", content: title },
        { property: "og:description", content: service.short },
        { property: "og:image", content: service.image },
        { name: "twitter:image", content: service.image },
      ],
    };
  },
  component: ServicePage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-bold">Serviço não encontrado</h1>
      <p className="mt-4 text-muted-foreground">
        O serviço que você procura não existe ou foi movido.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 font-semibold text-primary-foreground"
      >
        <ArrowLeft size={16} /> Voltar ao início
      </Link>
    </div>
  ),
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.title}
            width={1280}
            height={800}
            className="h-full w-full object-cover object-center opacity-30"
            style={{ objectPosition: "center 30%" }}
          />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
          <div className="absolute inset-0 bg-grid opacity-40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft size={14} /> Todos os serviços
          </Link>
          <div className="mt-6 text-xs uppercase tracking-[0.2em] text-primary">{service.tagline}</div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-foreground/80">{service.short}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-3">
          <div className="overflow-hidden rounded-3xl border border-border/70 shadow-[var(--shadow-elevated)]">
            <img
              src={service.image}
              alt={service.title}
              loading="lazy"
              decoding="async"
              width={1280}
              height={800}
              className="w-full object-cover object-center"
              style={{ objectPosition: "center 30%" }}
            />
          </div>
          <h2 className="mt-10 font-display text-2xl font-bold">Sobre o serviço</h2>
          <p className="mt-4 text-muted-foreground">{service.description}</p>

          <h3 className="mt-10 font-display text-xl font-semibold">O que entregamos</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {service.bullets.map((b: string) => (
              <li key={b} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                <span className="text-sm">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-2">
          <div className="sticky top-24 rounded-2xl border border-primary/30 bg-[color:var(--surface)] p-6 shadow-[var(--shadow-elevated)]">
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Fale com um especialista</div>
            <h3 className="mt-3 font-display text-2xl font-bold">
              Precisa de {service.title.toLowerCase()}?
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Envie um resumo do que você precisa e retornamos com um orçamento técnico.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                to="/orcamento"
                search={{ servico: service.slug }}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)] hover:brightness-110"
              >
                Solicitar orçamento
                <ArrowRight size={16} />
              </Link>
              <a
                href={whatsappUrl(`Olá KBO Sistemas! Tenho interesse em ${service.title}.`)}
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
            <h2 className="font-display text-2xl font-bold">Outros serviços</h2>
            <Link to="/" className="text-sm text-primary hover:underline">Ver todos</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                to="/servicos/$slug"
                params={{ slug: s.slug }}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary/60"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}