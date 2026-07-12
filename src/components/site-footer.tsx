import { Link } from "@tanstack/react-router";
import { Mail, Phone, MessageCircle, Instagram } from "lucide-react";
import { services } from "@/lib/services";
import {
  EMAIL,
  PHONE_PRIMARY_DISPLAY,
  PHONE_SECONDARY_DISPLAY,
  whatsappUrl,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-[color:var(--surface)]/95">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-primary font-display text-lg font-bold text-primary-foreground">
              K
            </span>
            <span className="font-display text-base font-semibold">
              KBO <span className="text-primary">Sistemas</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
            Execução e integração de sistemas elétricos e especiais — elétrica, sistemas especiais,
            automação e telecom. Parceiro estratégico: Fujitec Tecnologia.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Serviços</div>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: s.slug }}
                  className="text-foreground/80 transition-colors hover:text-primary"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Empresa</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/sobre" className="hover:text-primary">Sobre a KBO</Link></li>
            <li><Link to="/projetos" className="hover:text-primary">Projetos</Link></li>
            <li><Link to="/orcamento" className="hover:text-primary">Solicitar orçamento</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Contato</div>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={whatsappUrl("Olá! Gostaria de solicitar um orçamento.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-primary"
              >
                <MessageCircle size={16} className="text-primary" />
                WhatsApp {PHONE_PRIMARY_DISPLAY}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-foreground/80">
              <Phone size={16} className="text-primary" />
              {PHONE_SECONDARY_DISPLAY}
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:text-primary">
                <Mail size={16} className="text-primary" />
                {EMAIL}
              </a>
            </li>
            {INSTAGRAM_URL && (
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-primary"
                >
                  <Instagram size={16} className="text-primary" />
                  @{INSTAGRAM_HANDLE.replace(/^@/, "")}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} KBO Sistemas. Todos os direitos reservados.</span>
          <span>Elétrica · Sistemas Especiais · Automação · Telecom</span>
        </div>
      </div>
    </footer>
  );
}