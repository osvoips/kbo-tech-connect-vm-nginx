import eletricaAsset from "@/assets/kbo-eletrica-quadro.jpg.asset.json";
import sistemasAsset from "@/assets/kbo-sinalizacao.jpg.asset.json";
import automacaoAsset from "@/assets/kbo-equipe-automacao.jpg.asset.json";
import telecomAsset from "@/assets/kbo-racks.jpg.asset.json";
import sdaiAsset from "@/assets/kbo-painel-servidores.jpg.asset.json";
import manutencaoAsset from "@/assets/kbo-residencial-tecnicos.jpg.asset.json";

const eletricaImg = eletricaAsset.url;
const sistemasEspeciaisImg = sistemasAsset.url;
const automacaoImg = automacaoAsset.url;
const telecomImg = telecomAsset.url;
const sdaiImg = sdaiAsset.url;
const manutencaoImg = manutencaoAsset.url;

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  short: string;
  description: string;
  bullets: string[];
  image: string;
  icon: string;
  /** Área principal do portfólio 2026, ou serviço complementar. */
  featured?: boolean;
}

export const services: Service[] = [
  {
    slug: "eletrica",
    title: "Elétrica",
    tagline: "Infraestrutura elétrica executada com padrão de engenharia",
    short:
      "Infraestrutura elétrica, montagem de painéis e lançamento e organização de cabos para indústria, prédios e obras de alto padrão.",
    description:
      "Executamos toda a infraestrutura elétrica do seu projeto — de eletrocalhas, leitos e perfilados à montagem de quadros e painéis, com lançamento, identificação e organização de cabos dentro das normas ABNT e NR-10. Cada obra é entregue testada, documentada e com acabamento de alto padrão.",
    bullets: [
      "Infraestrutura elétrica (eletrocalhas, leitos, perfilados e tubulações)",
      "Montagem de quadros e painéis elétricos",
      "Lançamento, identificação e organização de cabos",
      "Instalação de luminárias, tomadas e pontos de força",
      "Adequações e laudos NR-10",
    ],
    image: eletricaImg,
    icon: "zap",
    featured: true,
  },
  {
    slug: "sistemas-especiais",
    title: "Sistemas Especiais",
    tagline: "CFTV, controle de acesso e redes integradas",
    short:
      "CFTV, controle de acesso, redes estruturadas e organização de racks para empresas, salas de reunião e áreas restritas.",
    description:
      "Projetamos e instalamos sistemas especiais que protegem, controlam e conectam o seu ambiente. Trabalhamos com CFTV IP, controle de acesso, redes estruturadas e organização de racks e patch panels, garantindo padronização, alto padrão de acabamento e comissionamento documentado.",
    bullets: [
      "CFTV IP (câmeras, gravadores e monitoramento)",
      "Controle de acesso (biometria, cartões e fechaduras eletrônicas)",
      "Redes estruturadas (Cat.6 / Cat.6A / fibra)",
      "Organização de racks, patch panels e switches",
      "Padronização de patch cords (cor e metragem)",
    ],
    image: sistemasEspeciaisImg,
    icon: "shield-alert",
    featured: true,
  },
  {
    slug: "automacao",
    title: "Automação",
    tagline: "Automação residencial e industrial, integrada de ponta a ponta",
    short:
      "Automação residencial e industrial, integração de sistemas e montagem de painéis de comando para operações mais eficientes.",
    description:
      "Da residência inteligente à planta industrial, entregamos soluções de automação que integram elétrica, iluminação, climatização, segurança e sistemas produtivos. Projetamos, montamos e comissionamos painéis de comando e integrações que colocam o cliente no controle da operação.",
    bullets: [
      "Automação residencial (iluminação, climatização, acessos, cenários)",
      "Automação industrial (CLPs, IHMs e supervisórios)",
      "Integração de sistemas (elétrica, HVAC, segurança, TI)",
      "Montagem de painéis de automação",
      "Comissionamento e documentação técnica",
    ],
    image: automacaoImg,
    icon: "cpu",
    featured: true,
  },
  {
    slug: "telecom",
    title: "Telecom",
    tagline: "Infraestrutura de rede com cabos certificados",
    short:
      "Infraestrutura de rede, passagem e organização de cabos e certificação de links para empresas que precisam de conectividade confiável.",
    description:
      "Implantamos a infraestrutura de telecom de ponta a ponta: eletrocalhas, dutos, passagem e organização de cabos, terminações e certificação. Cada link é testado e documentado, garantindo desempenho e conformidade com as normas EIA/TIA.",
    bullets: [
      "Infraestrutura de rede (eletrocalhas, dutos, perfilados)",
      "Passagem e organização de cabos",
      "Certificação de cabos metálicos e ópticos",
      "Fusão e terminação de fibra óptica",
      "Documentação de links e as-built",
    ],
    image: telecomImg,
    icon: "network",
    featured: true,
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
    icon: "shield",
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