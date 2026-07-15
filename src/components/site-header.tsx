import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { services } from "@/lib/services";
import kboLogoFull from "@/assets/kbo-logo-full.png";

const navBase =
  "text-sm font-medium text-foreground/80 hover:text-foreground transition-colors";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-header-circuits backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center h-full">
          <img
            src={kboLogoFull}
            alt="KBO Sistemas"
            className="h-16 w-auto object-contain"
            decoding="async"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/" className={navBase} activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }}>
            Início
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className={navBase + " inline-flex items-center gap-1"}>
              Serviços
              <svg width="10" height="10" viewBox="0 0 10 10" className="opacity-60">
                <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </button>
            {servicesOpen && (
              <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3">
                <div className="rounded-xl border border-border bg-card p-2 shadow-[var(--shadow-elevated)]">
                  {services.filter(s => s.featured).map((s) => (
                    <Link
                      key={s.slug}
                      to="/servicos/$slug"
                      params={{ slug: s.slug }}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-secondary"
                    >
                      <div className="font-medium text-foreground">{s.title}</div>
                      <div className="text-xs text-muted-foreground">{s.tagline}</div>
                    </Link>
                  ))}
                  <div className="border-t border-border/60 my-2" />
                  <div className="px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground font-semibold">Outros</div>
                  {services.filter(s => !s.featured).map((s) => (
                    <Link
                      key={s.slug}
                      to="/servicos/$slug"
                      params={{ slug: s.slug }}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-secondary"
                    >
                      <div className="font-medium text-foreground">{s.title}</div>
                      <div className="text-xs text-muted-foreground">{s.tagline}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link to="/sobre" className={navBase} activeProps={{ className: "text-primary" }}>
            Sobre
          </Link>
          <Link to="/projetos" className={navBase} activeProps={{ className: "text-primary" }}>
            Projetos
          </Link>
          <Link to="/orcamento" className={navBase} activeProps={{ className: "text-primary" }}>
            Contato
          </Link>
        </nav>

        <div className="hidden md:block">
          <Link
            to="/orcamento"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:brightness-110"
          >
            Solicitar orçamento
          </Link>
        </div>

        <button
          className="rounded-md border border-border p-2 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            <Link to="/" className="rounded px-2 py-2 text-sm hover:bg-secondary" onClick={() => setOpen(false)}>
              Início
            </Link>
            <div className="px-2 pt-2 text-xs uppercase tracking-widest text-muted-foreground">Serviços</div>
            {services.filter(s => s.featured).map((s) => (
              <Link
                key={s.slug}
                to="/servicos/$slug"
                params={{ slug: s.slug }}
                className="rounded px-2 py-2 text-sm hover:bg-secondary"
                onClick={() => setOpen(false)}
              >
                {s.title}
              </Link>
            ))}
            <div className="border-t border-border/60 my-2 mx-2" />
            <div className="px-2 text-xs uppercase tracking-widest text-muted-foreground">Outros</div>
            {services.filter(s => !s.featured).map((s) => (
              <Link
                key={s.slug}
                to="/servicos/$slug"
                params={{ slug: s.slug }}
                className="rounded px-2 py-2 text-sm hover:bg-secondary"
                onClick={() => setOpen(false)}
              >
                {s.title}
              </Link>
            ))}
            <Link to="/sobre" className="rounded px-2 py-2 text-sm hover:bg-secondary" onClick={() => setOpen(false)}>
              Sobre
            </Link>
            <Link to="/projetos" className="rounded px-2 py-2 text-sm hover:bg-secondary" onClick={() => setOpen(false)}>
              Projetos
            </Link>
            <Link
              to="/orcamento"
              className="mt-2 rounded-md bg-primary px-3 py-2 text-center text-sm font-semibold text-primary-foreground"
              onClick={() => setOpen(false)}
            >
              Solicitar orçamento
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}