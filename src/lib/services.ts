import automacaoImg from "@/assets/automacao.jpg";
import eletricaImg from "@/assets/eletrica.jpg";
import telecomImg from "@/assets/telecom.jpg";
import sdaiImg from "@/assets/sdai.jpg";
import manutencaoImg from "@/assets/manutencao.jpg";

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  short: string;
  description: string;
  bullets: string[];
  image: string;
  icon: string;
}

export const services: Service[] = [
  {
    slug: "automacao-industrial-predial",
    title: "Automação Industrial e Predial",
    tagline: "Controle inteligente para plantas e edifícios",
    short:
      "Projetos e integração de CLPs, IHMs, SCADA e automação predial para operações mais eficientes e seguras.",
    description:
      "Desenvolvemos soluções completas de automação para linhas de produção, utilidades e sistemas prediais. Da engenharia de detalhamento à programação de CLPs e supervisórios, entregamos processos estáveis, monitorados e prontos para escalar.",
    bullets: [
      "Programação de CLPs (Siemens, Rockwell, Schneider, WEG)",
      "Supervisórios SCADA e IHMs",
      "Automação predial (HVAC, iluminação, acessos)",
      "Retrofit de painéis e modernização de plantas",
      "Integração com ERP/MES e IoT industrial",
    ],
    image: automacaoImg,
    icon: "cpu",
  },
  {
    slug: "sistemas-eletricos",
    title: "Sistemas Elétricos",
    tagline: "Energia dimensionada, instalada e certificada",
    short:
      "Projetos, instalação e adequação de sistemas elétricos de baixa e média tensão, com laudos NR-10 e SPDA.",
    description:
      "Executamos instalações elétricas industriais, comerciais e prediais com rigor técnico, das entradas de energia aos quadros de distribuição. Trabalhamos dentro das NBRs e NR-10, garantindo segurança operacional e eficiência energética.",
    bullets: [
      "Projetos elétricos BT e MT",
      "Montagem e retrofit de painéis (CCM/QGBT)",
      "Aterramento e SPDA",
      "Laudos e adequações NR-10",
      "Eficiência energética e correção de fator de potência",
    ],
    image: eletricaImg,
    icon: "zap",
  },
  {
    slug: "telecom",
    title: "Telecom e Cabeamento",
    tagline: "Redes rápidas, estruturadas e certificadas",
    short:
      "Cabeamento estruturado, fibra óptica e infraestrutura de telecom para empresas e data centers.",
    description:
      "Projetamos e implantamos redes de dados e voz com cabeamento estruturado categoria 6/6A e fibra óptica monomodo/multimodo. Fornecemos certificação completa dos links, garantindo desempenho e conformidade com as normas EIA/TIA.",
    bullets: [
      "Cabeamento estruturado Cat.6 / Cat.6A / Cat.7",
      "Fibra óptica: fusão, terminação e certificação",
      "Racks, DIOs e organização de infraestrutura",
      "Redes Wi-Fi corporativas e site survey",
      "CFTV IP e controle de acesso",
    ],
    image: telecomImg,
    icon: "network",
  },
  {
    slug: "sdai",
    title: "SDAI — Detecção e Alarme de Incêndio",
    tagline: "Vidas protegidas por sistemas em conformidade",
    short:
      "Projeto, instalação e manutenção de Sistemas de Detecção e Alarme de Incêndio conforme NBR 17240 e IT-CBPMESP.",
    description:
      "Implantamos SDAI convencionais e endereçáveis com centrais, detectores, acionadores e sirenes, atendendo às exigências do Corpo de Bombeiros. Fazemos comissionamento, testes funcionais e manutenções periódicas para manter a certificação em dia.",
    bullets: [
      "Projeto e instalação de SDAI (NBR 17240)",
      "Centrais convencionais e endereçáveis",
      "Detectores de fumaça, calor, chama e gás",
      "Comissionamento, testes e ARTs",
      "Manutenção preventiva e corretiva",
    ],
    image: sdaiImg,
    icon: "shield-alert",
  },
  {
    slug: "manutencao-residencial",
    title: "Manutenção Residencial",
    tagline: "Sua casa segura e funcionando 100%",
    short:
      "Serviços elétricos, hidráulicos e de automação residencial com atendimento rápido e profissionais qualificados.",
    description:
      "Da troca de um disjuntor à instalação de um sistema completo de automação residencial, cuidamos da sua casa com o mesmo padrão técnico que aplicamos em obras industriais. Diagnóstico transparente e execução limpa.",
    bullets: [
      "Instalações e reparos elétricos residenciais",
      "Quadros, tomadas, iluminação e chuveiros",
      "Automação residencial e casa inteligente",
      "Interfones, portões e câmeras",
      "Manutenção preventiva programada",
    ],
    image: manutencaoImg,
    icon: "home",
  },
];

export const serviceBySlug = Object.fromEntries(
  services.map((s) => [s.slug, s]),
) as Record<string, Service>;