import laboratorioAsset from "@/assets/kbo-laboratorio.jpg.asset.json";
import corporativoAsset from "@/assets/kbo-sala-reuniao.jpg.asset.json";
import residencialAsset from "@/assets/kbo-residencial-acabado.jpg.asset.json";

const laboratorioImg = laboratorioAsset.url;
const corporativoImg = corporativoAsset.url;
const residencialImg = residencialAsset.url;

export interface Project {
  slug: string;
  title: string;
  type: string;
  local: string;
  area: string;
  periodo: string;
  short: string;
  scope: string[];
  diferenciais: string[];
  image: string;
}

export const projects: Project[] = [
  {
    slug: "ambiente-controlado-laboratorio-rj",
    title: "Implantação de sistemas elétricos e automação",
    type: "Ambiente controlado (área limpa / laboratório)",
    local: "Rio de Janeiro / RJ",
    area: "4.500 m²",
    periodo: "6 meses",
    short:
      "Infraestrutura elétrica, painéis de automação e sistemas para áreas limpas em laboratório de 4.500 m² no Rio de Janeiro.",
    scope: [
      "Infraestrutura elétrica (eletrocalhas, leitos, perfilados e tubulações)",
      "Lançamento, identificação e organização de cabos",
      "Montagem de quadros e painéis elétricos e de automação",
      "Sistemas para áreas limpas e laboratórios: pressurização, controle de partículas, monitoramento e alarmes",
    ],
    diferenciais: [
      "Alto padrão de acabamento e organização",
      "Integração entre sistemas",
      "Entrega testada, documentada e com comissionamento",
    ],
    image: laboratorioImg,
  },
  {
    slug: "salas-reuniao-areas-restritas-sp",
    title: "Implantação de rede e controle de acesso",
    type: "Salas de reunião e áreas restritas",
    local: "São Paulo / SP",
    area: "560 m²",
    periodo: "3 meses",
    short:
      "Cabeamento estruturado, padronização de racks e controle de acesso em ambiente corporativo em São Paulo.",
    scope: [
      "Organização e identificação de cabeamento estruturado",
      "Padronização de patch cords (cor e metragem)",
      "Organização de patch panels e switches",
      "Implementação de controle de acesso",
    ],
    diferenciais: [
      "Alto padrão de acabamento e organização",
      "Integração entre sistemas",
      "Entrega testada, documentada e com comissionamento",
    ],
    image: corporativoImg,
  },
  {
    slug: "residencial-alto-padrao-macae",
    title: "Implantação de sistemas elétricos e especiais",
    type: "Edifício residencial alto padrão",
    local: "Macaé / RJ",
    area: "3.500 m²",
    periodo: "8 meses",
    short:
      "Elétrica, iluminação, CFTV e controle de acesso em edifício residencial de alto padrão em Macaé.",
    scope: [
      "Lançamento de cabo de elétrica para os apartamentos e áreas externas",
      "Instalação de luminárias, tomadas e pontos de rede",
      "Montagem de quadros e painéis elétricos",
      "Implantação de CFTV e controle de acesso",
    ],
    diferenciais: [
      "Alto padrão de acabamento e organização",
      "Integração entre sistemas",
      "Entrega no prazo",
    ],
    image: residencialImg,
  },
];

export const projectBySlug = Object.fromEntries(
  projects.map((p) => [p.slug, p]),
) as Record<string, Project>;