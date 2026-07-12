import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { services } from "@/lib/services";
import {
  EMAIL,
  PHONE_PRIMARY_DISPLAY,
  PHONE_SECONDARY_DISPLAY,
  whatsappUrl,
} from "@/lib/contact";

const searchSchema = z.object({
  servico: z.string().optional(),
});

export const Route = createFileRoute("/orcamento")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Solicitar orçamento — KBO Sistemas" },
      {
        name: "description",
        content:
          "Solicite um orçamento para serviços de automação, elétrica, telecom, SDAI ou manutenção residencial com a KBO Sistemas.",
      },
    ],
  }),
  component: OrcamentoPage,
});

const formSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(100),
  telefone: z.string().trim().min(8, "Informe um telefone válido").max(30),
  email: z.string().trim().email("E-mail inválido").max(255).optional().or(z.literal("")),
  servico: z.string().min(1, "Escolha um serviço"),
  resumo: z.string().trim().min(10, "Descreva com pelo menos 10 caracteres").max(1500),
});

function OrcamentoPage() {
  const search = Route.useSearch();
  const [form, setForm] = useState({
    nome: "",
    telefone: "",
    email: "",
    servico: search.servico ?? "",
    resumo: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = formSchema.safeParse(form);
    if (!parsed.success) {
      const flat: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        flat[String(issue.path[0])] = issue.message;
      }
      setErrors(flat);
      return;
    }
    setErrors({});
    const service = services.find((s) => s.slug === parsed.data.servico);
    const msg = [
      `*Solicitação de orçamento — KBO Sistemas*`,
      ``,
      `*Nome:* ${parsed.data.nome}`,
      `*Telefone:* ${parsed.data.telefone}`,
      parsed.data.email ? `*E-mail:* ${parsed.data.email}` : null,
      `*Serviço:* ${service?.title ?? parsed.data.servico}`,
      ``,
      `*Resumo:*`,
      parsed.data.resumo,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappUrl(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-xs uppercase tracking-[0.2em] text-primary">Solicitar orçamento</div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Conte o que você precisa. <span className="text-gradient-brand">Retornamos rápido.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-foreground/80">
            Preencha o formulário abaixo — ao enviar, sua solicitação vai direto para o nosso WhatsApp
            com um resumo pronto para orçamento técnico.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5 lg:px-8">
        <form
          onSubmit={submit}
          className="lg:col-span-3 rounded-3xl border border-border/70 bg-card p-6 shadow-[var(--shadow-elevated)] sm:p-8"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nome completo" error={errors.nome} required>
              <input
                value={form.nome}
                onChange={(e) => update("nome", e.target.value)}
                maxLength={100}
                className="input"
                placeholder="Como podemos te chamar"
              />
            </Field>
            <Field label="Telefone / WhatsApp" error={errors.telefone} required>
              <input
                value={form.telefone}
                onChange={(e) => update("telefone", e.target.value)}
                maxLength={30}
                inputMode="tel"
                className="input"
                placeholder="(11) 90000-0000"
              />
            </Field>
          </div>
          <div className="mt-5">
            <Field label="E-mail (opcional)" error={errors.email}>
              <input
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                maxLength={255}
                type="email"
                className="input"
                placeholder="seu@email.com"
              />
            </Field>
          </div>
          <div className="mt-5">
            <Field label="Serviço de interesse" error={errors.servico} required>
              <select
                value={form.servico}
                onChange={(e) => update("servico", e.target.value)}
                className="input"
              >
                <option value="">Selecione um serviço</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
                <option value="outro">Outro / não sei especificar</option>
              </select>
            </Field>
          </div>
          <div className="mt-5">
            <Field label="Resumo e descrição do serviço" error={errors.resumo} required>
              <textarea
                value={form.resumo}
                onChange={(e) => update("resumo", e.target.value)}
                maxLength={1500}
                rows={6}
                className="input resize-none"
                placeholder="Descreva o local, prazo, quantidades e o que precisa ser feito."
              />
              <div className="mt-1 text-right text-xs text-muted-foreground">
                {form.resumo.length}/1500
              </div>
            </Field>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)] hover:brightness-110 sm:w-auto"
          >
            Enviar via WhatsApp
            <ArrowRight size={16} />
          </button>
          {sent && (
            <p className="mt-4 text-sm text-primary">
              Solicitação enviada! Se o WhatsApp não abriu, clique{" "}
              <a
                href={whatsappUrl("Olá KBO Sistemas! Gostaria de solicitar um orçamento.")}
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                aqui
              </a>
              .
            </p>
          )}

          <style>{`
            .input {
              width: 100%;
              border-radius: 0.5rem;
              border: 1px solid var(--color-border);
              background: color-mix(in oklab, var(--background) 60%, transparent);
              padding: 0.7rem 0.9rem;
              font-size: 0.9rem;
              color: var(--color-foreground);
              outline: none;
              transition: border-color .15s, box-shadow .15s;
            }
            .input:focus {
              border-color: var(--color-primary);
              box-shadow: 0 0 0 3px color-mix(in oklab, var(--color-primary) 25%, transparent);
            }
          `}</style>
        </form>

        <aside className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl border border-border/70 bg-[color:var(--surface)]/90 p-6 shadow-[var(--shadow-elevated)]">
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Fale direto</div>
            <h3 className="mt-2 font-display text-xl font-bold">Prefere ligar ou chamar no chat?</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={whatsappUrl("Olá KBO Sistemas! Gostaria de um orçamento.")}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 rounded-lg border border-border bg-background/40 p-3 hover:border-primary/60"
                >
                  <MessageCircle className="mt-0.5 text-primary" size={18} />
                  <div>
                    <div className="font-semibold">WhatsApp</div>
                    <div className="text-muted-foreground">{PHONE_PRIMARY_DISPLAY}</div>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3 rounded-lg border border-border bg-background/40 p-3">
                <Phone className="mt-0.5 text-primary" size={18} />
                <div>
                  <div className="font-semibold">Telefone</div>
                  <div className="text-muted-foreground">{PHONE_SECONDARY_DISPLAY}</div>
                </div>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-start gap-3 rounded-lg border border-border bg-background/40 p-3 hover:border-primary/60"
                >
                  <Mail className="mt-0.5 text-primary" size={18} />
                  <div>
                    <div className="font-semibold">E-mail</div>
                    <div className="text-muted-foreground">{EMAIL}</div>
                  </div>
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-border/70 bg-card p-6 shadow-[var(--shadow-elevated)]">
            <h3 className="font-display font-semibold">Nossos serviços</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/servicos/$slug"
                    params={{ slug: s.slug }}
                    className="text-foreground/80 hover:text-primary"
                  >
                    → {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}