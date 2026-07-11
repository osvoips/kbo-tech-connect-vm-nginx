## Comparação Site atual × Portfólio KBO 2026

### 1. Serviços oferecidos — DIVERGENTE

| Portfólio (oficial) | Site atual |
|---|---|
| Elétrica | ✅ Sistemas Elétricos |
| Sistemas Especiais (CFTV, controle de acesso, redes, racks) | ❌ Não existe como área |
| Automação (residencial + industrial, integração, painéis) | ⚠️ Está separado em 2 (Automação Industrial/Predial + Manutenção Residencial) |
| Telecom (infra, cabos, certificação) | ✅ Telecom e Cabeamento |
| — | ❌ **SDAI — não aparece no portfólio** |
| — | ⚠️ **Manutenção Residencial — não aparece no portfólio** |

**Ação:** reestruturar para as 4 áreas oficiais + confirmar com você se SDAI e Manutenção Residencial devem ser mantidos como serviços extras ou removidos.

### 2. Descrições técnicas — AJUSTAR

Bullets do site estão genéricos demais em relação ao portfólio. Vou reescrever cada serviço com os itens exatos do PDF (ex.: em Elétrica → "infraestrutura elétrica, montagem de painéis, lançamento e organização de cabos"; em Sistemas Especiais → "CFTV, controle de acesso, redes estruturadas, organização de racks").

### 3. Cases / Clientes — FALTANDO no site

Portfólio traz 3 obras executadas com dados concretos que hoje o site não mostra:

1. **Ambiente Controlado / Laboratório** — Rio de Janeiro/RJ · 4.500 m² · 6 meses
2. **Salas de Reunião e Áreas Restritas** — São Paulo/SP · 560 m² · 3 meses
3. **Edifício Residencial Alto Padrão** — Macaé/RJ · 3.500 m² · 8 meses

**Ação:** criar nova página `/projetos` + carrossel de destaques na home, usando as fotos reais extraídas do PDF (páginas 4, 5 e 6). Cada case com tipo, escopo executado, diferenciais, local, área e período.

### 4. Institucional — FALTANDO no site

Portfólio traz conteúdo institucional que hoje o site não tem:
- **Quem somos** (texto oficial)
- **Missão / Propósito / Valores** (6 valores: Qualidade, Responsabilidade, Comprometimento, Organização, Segurança, Inovação)
- **Pilares:** Segurança · Qualidade · Tecnologia · Compromisso · Foco na Execução · Equipe Qualificada · Padrão KBO
- **Slogans oficiais:** "Conexão · Confiança · Resultados" e "Tecnologia que transforma seu negócio"
- **Parceria com Fujitec** (operações offshore)

**Ação:** reescrever `/sobre` com esse conteúdo oficial e adicionar bloco "Parceiro estratégico — Fujitec" na home e no rodapé.

### 5. Dados da empresa — CONFLITO DE CONTATOS

O portfólio traz contatos **diferentes** dos que você me passou antes:

| Site atual (o que você mandou) | Portfólio 2026 |
|---|---|
| WhatsApp (11) 98605-0184 | Telefone **(21) 96865-2020** |
| Tel (21) 96062-6830 | — |
| osvoips@gmail.com | **contato@kbosistemas.com.br** |
| — | **www.kbosistemas.com.br** |

**Preciso da sua decisão:** quais contatos ficam no site oficial? Sugestão: usar os do portfólio (mais institucionais) e manter (11) 98605-0184 como WhatsApp de atendimento comercial — mas só faço isso se você confirmar.

---

## Escopo da entrega

1. **Reestruturar serviços** para 4 áreas oficiais: Elétrica · Sistemas Especiais · Automação · Telecom.
   - Reescrever títulos, taglines, bullets e descrições com o texto do portfólio.
   - Substituir imagens genéricas por composições alinhadas às fotos reais do PDF.
   - Decidir destino de SDAI e Manutenção Residencial (ver perguntas abaixo).

2. **Nova página `/projetos`** com os 3 cases reais.
   - Cards com tipo, local, área, período.
   - Página de detalhe por case com galeria (fotos extraídas do portfólio, páginas 4–6).
   - Seção "Projetos em destaque" na home linkando para `/projetos`.

3. **Reescrever `/sobre`** com conteúdo oficial:
   - Texto "Quem Somos" do portfólio.
   - Blocos Missão · Propósito · Valores.
   - Pilares (Segurança, Qualidade, Tecnologia, Compromisso).
   - Slogan "Conexão · Confiança · Resultados".

4. **Bloco "Parceria estratégica — Fujitec"** na home (após serviços) e menção no rodapé.

5. **Atualizar dados de contato** conforme sua decisão (header, footer, botão WhatsApp, página de orçamento, sitemap).

6. **Aplicar o slogan** "Tecnologia que transforma seu negócio" como headline secundária no hero.

7. **Copiar fotos reais** do PDF (parsed-documents://) para `src/assets/projetos/` e usá-las nos cases (as fotos genéricas geradas por IA nas subpáginas serão substituídas por fotos reais quando o serviço tiver correspondência no portfólio).

---

## Perguntas antes de implementar

1. **SDAI (Detecção de Incêndio)** — remover do site ou manter como serviço complementar (não está no portfólio 2026)?
2. **Manutenção Residencial** — remover ou manter como categoria à parte (o portfólio cita apenas "Automação Residencial")?
3. **Contatos oficiais** — uso os do portfólio como principais [(21) 96865-2020 · contato@kbosistemas.com.br · www.kbosistemas.com.br] e mantenho (11) 98605-0184 como WhatsApp comercial? Ou você quer outra combinação?
4. **Instagram** — segue sem, correto? (não aparece no portfólio)

Assim que você responder essas 4 perguntas, implemento tudo de uma vez.