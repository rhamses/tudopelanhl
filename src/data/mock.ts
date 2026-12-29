export type LeagueId = "nhl" | "ahl" | "echl";

export type Division = {
  league: LeagueId;
  slug: string;
  name: string;
  conference: string;
};

export type Team = {
  slug: string;
  name: string;
  short: string;
  city: string;
  arena: string;
  arenaExterior: string;
  arenaExteriorAlt: string;
  cups: number;
  founded: number;
  league: LeagueId;
  division: string;
  color: string;
  record: { gp: number; w: number; l: number; otl: number; pts: number; gf: number; ga: number };
  lineup: { group: string; players: string[] }[];
  franchiseRecords: { label: string; value: string }[];
  leaders: { label: string; player: string; value: string }[];
  affiliates: string[];
};

export type Player = {
  slug: string;
  name: string;
  number: number;
  pos: string;
  shoots: string;
  height: string;
  birth: string;
  hometown: string;
  team: string;
  bio: string;
  seasons: {
    season: string;
    league: string;
    team: string;
    gp: number;
    g: number;
    a: number;
    pts: number;
  }[];
};

export type Game = {
  id: string;
  league: LeagueId;
  status: "agendado" | "ao-vivo" | "final";
  timeBrasilia: string;
  home: string;
  away: string;
  homeScore: number | null;
  awayScore: number | null;
  arena: string;
  lineup: boolean;
  period?: string;
};

export const leagues: { id: LeagueId; name: string; path: string }[] = [
  { id: "nhl", name: "NHL", path: "/nhl" },
  { id: "ahl", name: "AHL", path: "/ahl" },
  { id: "echl", name: "ECHL", path: "/echl" },
];

export const divisions: Division[] = [
  { league: "nhl", slug: "atlantica", name: "Atlântica", conference: "Leste" },
  { league: "nhl", slug: "metropolitana", name: "Metropolitana", conference: "Leste" },
  { league: "nhl", slug: "central", name: "Central", conference: "Oeste" },
  { league: "nhl", slug: "pacifica", name: "Pacífica", conference: "Oeste" },
  { league: "ahl", slug: "atlantic", name: "Atlantic", conference: "Leste" },
  { league: "ahl", slug: "north", name: "North", conference: "Leste" },
  { league: "ahl", slug: "central", name: "Central", conference: "Oeste" },
  { league: "ahl", slug: "pacific", name: "Pacific", conference: "Oeste" },
  { league: "echl", slug: "north", name: "North", conference: "Leste" },
  { league: "echl", slug: "south", name: "South", conference: "Leste" },
  { league: "echl", slug: "central", name: "Central", conference: "Oeste" },
  { league: "echl", slug: "mountain", name: "Mountain", conference: "Oeste" },
];

export const teams: Team[] = [
  {
    slug: "lobos-do-porto",
    name: "Lobos do Porto",
    short: "LDP",
    city: "Porto Aurora",
    arena: "Arena do Cais",
    arenaExterior: "/mock/arenas/lobos-do-porto.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Arena do Cais",
    cups: 2,
    founded: 1994,
    league: "nhl",
    division: "atlantica",
    color: "#1d4e89",
    record: { gp: 28, w: 17, l: 8, otl: 3, pts: 37, gf: 92, ga: 74 },
    lineup: [
      { group: "Ataque 1", players: ["rafael-norte", "caio-lumen", "ivo-marinho"] },
      { group: "Ataque 2", players: ["teo-vale"] },
      { group: "Defesa", players: ["bruno-cais"] },
      { group: "Goleiros", players: ["nina-farol"] },
    ],
    franchiseRecords: [
      { label: "Mais pontos numa temporada", value: "118 (fictício)" },
      { label: "Mais gols numa temporada", value: "54 (fictício)" },
      { label: "Sequência de vitórias", value: "11 jogos" },
    ],
    leaders: [
      { label: "Pontos na carreira", player: "rafael-norte", value: "612" },
      { label: "Gols na carreira", player: "ivo-marinho", value: "288" },
      { label: "Jogos na carreira", player: "bruno-cais", value: "904" },
    ],
    affiliates: ["filhotes-do-porto"],
  },
  {
    slug: "falcoes-da-serra",
    name: "Falcões da Serra",
    short: "FDS",
    city: "Serra Alta",
    arena: "Pavilhão do Vento",
    arenaExterior: "/mock/arenas/falcoes-da-serra.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Pavilhão do Vento",
    cups: 0,
    founded: 2001,
    league: "nhl",
    division: "atlantica",
    color: "#7a1f2b",
    record: { gp: 28, w: 14, l: 11, otl: 3, pts: 31, gf: 81, ga: 86 },
    lineup: [
      { group: "Ataque 1", players: ["lia-crista"] },
      { group: "Defesa", players: ["otto-pico"] },
      { group: "Goleiros", players: ["mel-ninho"] },
    ],
    franchiseRecords: [
      { label: "Mais pontos numa temporada", value: "97 (fictício)" },
      { label: "Mais vitórias numa temporada", value: "46" },
    ],
    leaders: [
      { label: "Pontos na carreira", player: "lia-crista", value: "401" },
      { label: "Gols na carreira", player: "lia-crista", value: "176" },
    ],
    affiliates: ["garras-da-serra"],
  },
  {
    slug: "relampagos-da-capital",
    name: "Relâmpagos da Capital",
    short: "RDC",
    city: "Capital Nova",
    arena: "Fórum Relâmpago",
    arenaExterior: "/mock/arenas/relampagos-da-capital.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Fórum Relâmpago",
    cups: 4,
    founded: 1978,
    league: "nhl",
    division: "metropolitana",
    color: "#c9a227",
    record: { gp: 27, w: 16, l: 9, otl: 2, pts: 34, gf: 88, ga: 79 },
    lineup: [
      { group: "Ataque 1", players: ["hugo-faisca"] },
      { group: "Defesa", players: ["vera-trilho"] },
      { group: "Goleiros", players: ["paulo-arco"] },
    ],
    franchiseRecords: [
      { label: "Mais pontos numa temporada", value: "124 (fictício)" },
      { label: "Mais assistências numa temporada", value: "71" },
    ],
    leaders: [
      { label: "Pontos na carreira", player: "hugo-faisca", value: "540" },
      { label: "Jogos na carreira", player: "vera-trilho", value: "811" },
    ],
    affiliates: ["faiscas-da-capital"],
  },
  {
    slug: "corvos-do-rio",
    name: "Corvos do Rio",
    short: "CDR",
    city: "Rio Gelo",
    arena: "Margem Arena",
    arenaExterior: "/mock/arenas/corvos-do-rio.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Margem Arena",
    cups: 1,
    founded: 1999,
    league: "nhl",
    division: "metropolitana",
    color: "#2b2b2b",
    record: { gp: 28, w: 12, l: 13, otl: 3, pts: 27, gf: 76, ga: 84 },
    lineup: [
      { group: "Ataque 1", players: ["dora-margem"] },
      { group: "Goleiros", players: ["rui-ponte"] },
    ],
    franchiseRecords: [{ label: "Mais gols numa temporada", value: "49 (fictício)" }],
    leaders: [{ label: "Pontos na carreira", player: "dora-margem", value: "366" }],
    affiliates: [],
  },
  {
    slug: "furacao-da-planicie",
    name: "Furacão da Planície",
    short: "FPL",
    city: "Planície Clara",
    arena: "Campo Aberto",
    arenaExterior: "/mock/arenas/furacao-da-planicie.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Campo Aberto",
    cups: 3,
    founded: 1986,
    league: "nhl",
    division: "central",
    color: "#0f6b4c",
    record: { gp: 28, w: 18, l: 7, otl: 3, pts: 39, gf: 95, ga: 70 },
    lineup: [
      { group: "Ataque 1", players: ["sofia-vento"] },
      { group: "Defesa", players: ["nelio-campo"] },
      { group: "Goleiros", players: ["iara-sulco"] },
    ],
    franchiseRecords: [
      { label: "Mais pontos numa temporada", value: "121 (fictício)" },
      { label: "Menos gols sofridos", value: "168" },
    ],
    leaders: [
      { label: "Pontos na carreira", player: "sofia-vento", value: "588" },
      { label: "Gols na carreira", player: "sofia-vento", value: "301" },
    ],
    affiliates: ["poeira-da-planicie"],
  },
  {
    slug: "mineradores-da-mina",
    name: "Mineradores da Mina",
    short: "MDM",
    city: "Mina Dourada",
    arena: "Poço Arena",
    arenaExterior: "/mock/arenas/mineradores-da-mina.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Poço Arena",
    cups: 0,
    founded: 1992,
    league: "nhl",
    division: "central",
    color: "#8a5a12",
    record: { gp: 27, w: 11, l: 12, otl: 4, pts: 26, gf: 74, ga: 88 },
    lineup: [
      { group: "Ataque 1", players: ["gil-veio"] },
      { group: "Goleiros", players: ["ana-poco"] },
    ],
    franchiseRecords: [{ label: "Mais jogos de um goleiro", value: "62 numa temporada" }],
    leaders: [{ label: "Pontos na carreira", player: "gil-veio", value: "344" }],
    affiliates: [],
  },
  {
    slug: "ondas-do-pacifico",
    name: "Ondas do Pacífico",
    short: "ODP",
    city: "Costa Oeste",
    arena: "Maré Alta",
    arenaExterior: "/mock/arenas/ondas-do-pacifico.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Maré Alta",
    cups: 1,
    founded: 1993,
    league: "nhl",
    division: "pacifica",
    color: "#0e7490",
    record: { gp: 28, w: 15, l: 10, otl: 3, pts: 33, gf: 85, ga: 80 },
    lineup: [
      { group: "Ataque 1", players: ["luna-mare"] },
      { group: "Defesa", players: ["pietro-sal"] },
      { group: "Goleiros", players: ["eva-quebra"] },
    ],
    franchiseRecords: [{ label: "Mais pontos numa temporada", value: "109 (fictício)" }],
    leaders: [{ label: "Pontos na carreira", player: "luna-mare", value: "477" }],
    affiliates: ["marola-da-costa"],
  },
  {
    slug: "vulcoes-da-ilha",
    name: "Vulcões da Ilha",
    short: "VDI",
    city: "Ilha Fogo",
    arena: "Cratera",
    arenaExterior: "/mock/arenas/vulcoes-da-ilha.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Cratera",
    cups: 0,
    founded: 2004,
    league: "nhl",
    division: "pacifica",
    color: "#b42318",
    record: { gp: 28, w: 13, l: 12, otl: 3, pts: 29, gf: 79, ga: 83 },
    lineup: [
      { group: "Ataque 1", players: ["noa-lava"] },
      { group: "Goleiros", players: ["tito-cinza"] },
    ],
    franchiseRecords: [{ label: "Mais gols numa temporada", value: "47 (fictício)" }],
    leaders: [{ label: "Gols na carreira", player: "noa-lava", value: "198" }],
    affiliates: [],
  },
  {
    slug: "filhotes-do-porto",
    name: "Filhotes do Porto",
    short: "FPO",
    city: "Porto Aurora",
    arena: "Cais Menor",
    arenaExterior: "/mock/arenas/filhotes-do-porto.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Cais Menor",
    cups: 0,
    founded: 1996,
    league: "ahl",
    division: "atlantic",
    color: "#3b6ea5",
    record: { gp: 26, w: 15, l: 8, otl: 3, pts: 33, gf: 78, ga: 69 },
    lineup: [
      { group: "Ataque 1", players: ["caio-lumen"] },
      { group: "Goleiros", players: ["nina-farol"] },
    ],
    franchiseRecords: [{ label: "Mais vitórias numa temporada", value: "41 (fictício)" }],
    leaders: [{ label: "Pontos na carreira no clube", player: "caio-lumen", value: "88" }],
    affiliates: ["crias-do-cais"],
  },
  {
    slug: "garras-da-serra",
    name: "Garras da Serra",
    short: "GDS",
    city: "Serra Alta",
    arena: "Ninho Arena",
    arenaExterior: "/mock/arenas/garras-da-serra.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Ninho Arena",
    cups: 0,
    founded: 2003,
    league: "ahl",
    division: "north",
    color: "#9b3040",
    record: { gp: 25, w: 12, l: 10, otl: 3, pts: 27, gf: 70, ga: 73 },
    lineup: [{ group: "Ataque 1", players: ["lia-crista"] }],
    franchiseRecords: [{ label: "Mais pontos numa temporada", value: "79 (fictício)" }],
    leaders: [{ label: "Pontos na carreira no clube", player: "lia-crista", value: "64" }],
    affiliates: [],
  },
  {
    slug: "faiscas-da-capital",
    name: "Faíscas da Capital",
    short: "FCA",
    city: "Capital Nova",
    arena: "Galpão Leste",
    arenaExterior: "/mock/arenas/faiscas-da-capital.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Galpão Leste",
    cups: 0,
    founded: 1981,
    league: "ahl",
    division: "central",
    color: "#d4a017",
    record: { gp: 26, w: 14, l: 9, otl: 3, pts: 31, gf: 75, ga: 71 },
    lineup: [{ group: "Ataque 1", players: ["hugo-faisca"] }],
    franchiseRecords: [{ label: "Mais gols numa temporada", value: "38 (fictício)" }],
    leaders: [{ label: "Gols na carreira no clube", player: "hugo-faisca", value: "41" }],
    affiliates: [],
  },
  {
    slug: "marola-da-costa",
    name: "Marola da Costa",
    short: "MDC",
    city: "Costa Oeste",
    arena: "Doca Arena",
    arenaExterior: "/mock/arenas/marola-da-costa.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Doca Arena",
    cups: 0,
    founded: 1998,
    league: "ahl",
    division: "pacific",
    color: "#155e75",
    record: { gp: 26, w: 13, l: 11, otl: 2, pts: 28, gf: 72, ga: 74 },
    lineup: [{ group: "Ataque 1", players: ["luna-mare"] }],
    franchiseRecords: [{ label: "Mais assistências numa temporada", value: "44 (fictício)" }],
    leaders: [{ label: "Pontos na carreira no clube", player: "luna-mare", value: "71" }],
    affiliates: ["espuma-da-baia"],
  },
  {
    slug: "crias-do-cais",
    name: "Crias do Cais",
    short: "CDC",
    city: "Porto Aurora",
    arena: "Galpão do Cais",
    arenaExterior: "/mock/arenas/crias-do-cais.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Galpão do Cais",
    cups: 0,
    founded: 2008,
    league: "echl",
    division: "north",
    color: "#4c6a8a",
    record: { gp: 24, w: 13, l: 8, otl: 3, pts: 29, gf: 71, ga: 66 },
    lineup: [{ group: "Ataque 1", players: ["teo-vale"] }],
    franchiseRecords: [{ label: "Mais vitórias numa temporada", value: "36 (fictício)" }],
    leaders: [{ label: "Pontos na carreira no clube", player: "teo-vale", value: "52" }],
    affiliates: [],
  },
  {
    slug: "gelo-do-sul",
    name: "Gelo do Sul",
    short: "GDSU",
    city: "Baixada Fria",
    arena: "Pista Sul",
    arenaExterior: "/mock/arenas/gelo-do-sul.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Pista Sul",
    cups: 0,
    founded: 2011,
    league: "echl",
    division: "south",
    color: "#1e3a5f",
    record: { gp: 24, w: 10, l: 11, otl: 3, pts: 23, gf: 62, ga: 70 },
    lineup: [{ group: "Goleiros", players: ["rui-ponte"] }],
    franchiseRecords: [{ label: "Menos gols sofridos", value: "112 (fictício)" }],
    leaders: [{ label: "Jogos na carreira no clube", player: "rui-ponte", value: "70" }],
    affiliates: [],
  },
  {
    slug: "poeira-da-planicie",
    name: "Poeira da Planície",
    short: "PDP",
    city: "Planície Clara",
    arena: "Galpão Aberto",
    arenaExterior: "/mock/arenas/poeira-da-planicie.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Galpão Aberto",
    cups: 0,
    founded: 2006,
    league: "echl",
    division: "central",
    color: "#3f7d5a",
    record: { gp: 25, w: 14, l: 9, otl: 2, pts: 30, gf: 74, ga: 68 },
    lineup: [{ group: "Defesa", players: ["nelio-campo"] }],
    franchiseRecords: [{ label: "Mais pontos de um defensor", value: "41 (fictício)" }],
    leaders: [{ label: "Pontos na carreira no clube", player: "nelio-campo", value: "39" }],
    affiliates: [],
  },
  {
    slug: "espuma-da-baia",
    name: "Espuma da Baía",
    short: "EDB",
    city: "Baía Azul",
    arena: "Cais da Baía",
    arenaExterior: "/mock/arenas/espuma-da-baia.jpg",
    arenaExteriorAlt: "Foto fictícia do exterior da Cais da Baía",
    cups: 0,
    founded: 2014,
    league: "echl",
    division: "mountain",
    color: "#0f766e",
    record: { gp: 24, w: 11, l: 10, otl: 3, pts: 25, gf: 65, ga: 69 },
    lineup: [{ group: "Ataque 1", players: ["pietro-sal"] }],
    franchiseRecords: [{ label: "Mais gols numa temporada", value: "33 (fictício)" }],
    leaders: [{ label: "Gols na carreira no clube", player: "pietro-sal", value: "28" }],
    affiliates: [],
  },
];

export const players: Player[] = [
  {
    slug: "rafael-norte",
    name: "Rafael Norte",
    number: 19,
    pos: "C",
    shoots: "esquerda",
    height: "1,85 m",
    birth: "12 mar 1998",
    hometown: "Porto Aurora",
    team: "lobos-do-porto",
    bio: "Central dos Lobos do Porto. Organiza o ataque e costuma sair no faceoff da linha 1. Números abaixo são fictícios, só para o mockup.",
    seasons: [
      { season: "2022-23", league: "ECHL", team: "Crias do Cais", gp: 18, g: 7, a: 11, pts: 18 },
      { season: "2022-23", league: "AHL", team: "Filhotes do Porto", gp: 42, g: 12, a: 19, pts: 31 },
      { season: "2023-24", league: "AHL", team: "Filhotes do Porto", gp: 28, g: 9, a: 16, pts: 25 },
      { season: "2023-24", league: "NHL", team: "Lobos do Porto", gp: 46, g: 11, a: 18, pts: 29 },
      { season: "2024-25", league: "NHL", team: "Lobos do Porto", gp: 74, g: 22, a: 31, pts: 53 },
      { season: "2025-26", league: "NHL", team: "Lobos do Porto", gp: 28, g: 9, a: 14, pts: 23 },
    ],
  },
  {
    slug: "caio-lumen",
    name: "Caio Lumen",
    number: 27,
    pos: "PD",
    shoots: "direita",
    height: "1,80 m",
    birth: "4 jul 2001",
    hometown: "Farol do Sul",
    team: "lobos-do-porto",
    bio: "Ponta direita em transição entre AHL e NHL. Chute rápido no círculo direito. Dados fictícios.",
    seasons: [
      { season: "2023-24", league: "ECHL", team: "Crias do Cais", gp: 31, g: 14, a: 12, pts: 26 },
      { season: "2024-25", league: "AHL", team: "Filhotes do Porto", gp: 61, g: 21, a: 24, pts: 45 },
      { season: "2025-26", league: "AHL", team: "Filhotes do Porto", gp: 12, g: 5, a: 6, pts: 11 },
      { season: "2025-26", league: "NHL", team: "Lobos do Porto", gp: 16, g: 4, a: 5, pts: 9 },
    ],
  },
  {
    slug: "ivo-marinho",
    name: "Ivo Marinho",
    number: 91,
    pos: "PE",
    shoots: "esquerda",
    height: "1,88 m",
    birth: "22 jan 1994",
    hometown: "Cais Velho",
    team: "lobos-do-porto",
    bio: "Veterano da ponta esquerda. Especialista em power play. Recordista fictício de gols da franquia.",
    seasons: [
      { season: "2018-19", league: "NHL", team: "Lobos do Porto", gp: 70, g: 24, a: 21, pts: 45 },
      { season: "2023-24", league: "NHL", team: "Lobos do Porto", gp: 76, g: 29, a: 27, pts: 56 },
      { season: "2024-25", league: "NHL", team: "Lobos do Porto", gp: 71, g: 26, a: 25, pts: 51 },
      { season: "2025-26", league: "NHL", team: "Lobos do Porto", gp: 28, g: 11, a: 9, pts: 20 },
    ],
  },
  {
    slug: "teo-vale",
    name: "Téo Vale",
    number: 14,
    pos: "C",
    shoots: "esquerda",
    height: "1,78 m",
    birth: "9 set 2003",
    hometown: "Vale Claro",
    team: "crias-do-cais",
    bio: "Jovem central cedido às Crias do Cais. Ainda aparece em treinos dos Lobos. Dados fictícios.",
    seasons: [
      { season: "2024-25", league: "ECHL", team: "Crias do Cais", gp: 48, g: 13, a: 18, pts: 31 },
      { season: "2025-26", league: "ECHL", team: "Crias do Cais", gp: 20, g: 8, a: 9, pts: 17 },
      { season: "2025-26", league: "NHL", team: "Lobos do Porto", gp: 3, g: 0, a: 1, pts: 1 },
    ],
  },
  {
    slug: "bruno-cais",
    name: "Bruno Cais",
    number: 6,
    pos: "D",
    shoots: "direita",
    height: "1,93 m",
    birth: "1 fev 1992",
    hometown: "Porto Aurora",
    team: "lobos-do-porto",
    bio: "Defensor de contenção. Capitão alternativo fictício dos Lobos.",
    seasons: [
      { season: "2016-17", league: "AHL", team: "Filhotes do Porto", gp: 55, g: 3, a: 14, pts: 17 },
      { season: "2024-25", league: "NHL", team: "Lobos do Porto", gp: 78, g: 4, a: 16, pts: 20 },
      { season: "2025-26", league: "NHL", team: "Lobos do Porto", gp: 27, g: 1, a: 7, pts: 8 },
    ],
  },
  {
    slug: "nina-farol",
    name: "Nina Farol",
    number: 30,
    pos: "G",
    shoots: "esquerda",
    height: "1,76 m",
    birth: "18 nov 1997",
    hometown: "Farol do Sul",
    team: "lobos-do-porto",
    bio: "Goleira titular fictícia. A tabela usa G e A como gols e assistências creditados, no padrão de súmula.",
    seasons: [
      { season: "2022-23", league: "AHL", team: "Filhotes do Porto", gp: 34, g: 0, a: 1, pts: 1 },
      { season: "2024-25", league: "NHL", team: "Lobos do Porto", gp: 41, g: 0, a: 2, pts: 2 },
      { season: "2025-26", league: "NHL", team: "Lobos do Porto", gp: 16, g: 0, a: 1, pts: 1 },
    ],
  },
  {
    slug: "lia-crista",
    name: "Lia Crista",
    number: 88,
    pos: "C",
    shoots: "direita",
    height: "1,73 m",
    birth: "30 mai 1999",
    hometown: "Serra Alta",
    team: "falcoes-da-serra",
    bio: "Central dos Falcões. Joga o ritmo da divisão Atlântica. Dados fictícios.",
    seasons: [
      { season: "2021-22", league: "AHL", team: "Garras da Serra", gp: 58, g: 17, a: 22, pts: 39 },
      { season: "2024-25", league: "NHL", team: "Falcões da Serra", gp: 72, g: 19, a: 28, pts: 47 },
      { season: "2025-26", league: "NHL", team: "Falcões da Serra", gp: 28, g: 8, a: 12, pts: 20 },
    ],
  },
  {
    slug: "otto-pico",
    name: "Otto Pico",
    number: 4,
    pos: "D",
    shoots: "esquerda",
    height: "1,91 m",
    birth: "7 abr 1996",
    hometown: "Pico Norte",
    team: "falcoes-da-serra",
    bio: "Defensor físico dos Falcões. Dados fictícios.",
    seasons: [
      { season: "2024-25", league: "NHL", team: "Falcões da Serra", gp: 69, g: 3, a: 12, pts: 15 },
      { season: "2025-26", league: "NHL", team: "Falcões da Serra", gp: 26, g: 1, a: 5, pts: 6 },
    ],
  },
  {
    slug: "mel-ninho",
    name: "Mel Ninho",
    number: 35,
    pos: "G",
    shoots: "esquerda",
    height: "1,82 m",
    birth: "14 ago 1995",
    hometown: "Serra Alta",
    team: "falcoes-da-serra",
    bio: "Goleiro dos Falcões. Dados fictícios.",
    seasons: [
      { season: "2024-25", league: "NHL", team: "Falcões da Serra", gp: 44, g: 0, a: 1, pts: 1 },
      { season: "2025-26", league: "NHL", team: "Falcões da Serra", gp: 17, g: 0, a: 0, pts: 0 },
    ],
  },
  {
    slug: "hugo-faisca",
    name: "Hugo Faísca",
    number: 17,
    pos: "C",
    shoots: "esquerda",
    height: "1,83 m",
    birth: "3 dez 1996",
    hometown: "Capital Nova",
    team: "relampagos-da-capital",
    bio: "Central dos Relâmpagos. Dados fictícios.",
    seasons: [
      { season: "2019-20", league: "AHL", team: "Faíscas da Capital", gp: 49, g: 16, a: 21, pts: 37 },
      { season: "2024-25", league: "NHL", team: "Relâmpagos da Capital", gp: 75, g: 25, a: 34, pts: 59 },
      { season: "2025-26", league: "NHL", team: "Relâmpagos da Capital", gp: 27, g: 10, a: 13, pts: 23 },
    ],
  },
  {
    slug: "vera-trilho",
    name: "Vera Trilho",
    number: 2,
    pos: "D",
    shoots: "direita",
    height: "1,79 m",
    birth: "21 jun 1993",
    hometown: "Trilho Alto",
    team: "relampagos-da-capital",
    bio: "Defensora dos Relâmpagos. Dados fictícios.",
    seasons: [
      { season: "2024-25", league: "NHL", team: "Relâmpagos da Capital", gp: 80, g: 6, a: 22, pts: 28 },
      { season: "2025-26", league: "NHL", team: "Relâmpagos da Capital", gp: 27, g: 2, a: 9, pts: 11 },
    ],
  },
  {
    slug: "paulo-arco",
    name: "Paulo Arco",
    number: 1,
    pos: "G",
    shoots: "esquerda",
    height: "1,87 m",
    birth: "11 out 1991",
    hometown: "Capital Nova",
    team: "relampagos-da-capital",
    bio: "Goleiro veterano. Dados fictícios.",
    seasons: [
      { season: "2024-25", league: "NHL", team: "Relâmpagos da Capital", gp: 48, g: 0, a: 1, pts: 1 },
      { season: "2025-26", league: "NHL", team: "Relâmpagos da Capital", gp: 15, g: 0, a: 1, pts: 1 },
    ],
  },
  {
    slug: "dora-margem",
    name: "Dora Margem",
    number: 23,
    pos: "PE",
    shoots: "esquerda",
    height: "1,74 m",
    birth: "16 fev 2000",
    hometown: "Rio Gelo",
    team: "corvos-do-rio",
    bio: "Ponta dos Corvos. Dados fictícios.",
    seasons: [
      { season: "2023-24", league: "ECHL", team: "Gelo do Sul", gp: 22, g: 9, a: 8, pts: 17 },
      { season: "2024-25", league: "NHL", team: "Corvos do Rio", gp: 68, g: 18, a: 16, pts: 34 },
      { season: "2025-26", league: "NHL", team: "Corvos do Rio", gp: 28, g: 7, a: 8, pts: 15 },
    ],
  },
  {
    slug: "rui-ponte",
    name: "Rui Ponte",
    number: 33,
    pos: "G",
    shoots: "direita",
    height: "1,84 m",
    birth: "8 mai 1998",
    hometown: "Ponte Velha",
    team: "corvos-do-rio",
    bio: "Goleiro que passou pelo Gelo do Sul. Dados fictícios.",
    seasons: [
      { season: "2022-23", league: "ECHL", team: "Gelo do Sul", gp: 29, g: 0, a: 0, pts: 0 },
      { season: "2025-26", league: "NHL", team: "Corvos do Rio", gp: 14, g: 0, a: 0, pts: 0 },
    ],
  },
  {
    slug: "sofia-vento",
    name: "Sofia Vento",
    number: 13,
    pos: "C",
    shoots: "esquerda",
    height: "1,77 m",
    birth: "25 jul 1997",
    hometown: "Planície Clara",
    team: "furacao-da-planicie",
    bio: "Artilheira fictícia do Furacão. Lidera a lista de gols deste mockup.",
    seasons: [
      { season: "2024-25", league: "NHL", team: "Furacão da Planície", gp: 77, g: 34, a: 29, pts: 63 },
      { season: "2025-26", league: "NHL", team: "Furacão da Planície", gp: 28, g: 14, a: 12, pts: 26 },
    ],
  },
  {
    slug: "nelio-campo",
    name: "Nélio Campo",
    number: 8,
    pos: "D",
    shoots: "direita",
    height: "1,90 m",
    birth: "2 jan 1995",
    hometown: "Planície Clara",
    team: "furacao-da-planicie",
    bio: "Defensor do Furacão, com passagem pela Poeira. Dados fictícios.",
    seasons: [
      { season: "2018-19", league: "ECHL", team: "Poeira da Planície", gp: 40, g: 4, a: 11, pts: 15 },
      { season: "2025-26", league: "NHL", team: "Furacão da Planície", gp: 28, g: 3, a: 10, pts: 13 },
    ],
  },
  {
    slug: "iara-sulco",
    name: "Iara Sulco",
    number: 40,
    pos: "G",
    shoots: "esquerda",
    height: "1,75 m",
    birth: "19 set 1999",
    hometown: "Sulco Verde",
    team: "furacao-da-planicie",
    bio: "Goleira do Furacão. Dados fictícios.",
    seasons: [
      { season: "2025-26", league: "NHL", team: "Furacão da Planície", gp: 18, g: 0, a: 1, pts: 1 },
    ],
  },
  {
    slug: "gil-veio",
    name: "Gil Veio",
    number: 71,
    pos: "PD",
    shoots: "direita",
    height: "1,81 m",
    birth: "6 mar 1998",
    hometown: "Mina Dourada",
    team: "mineradores-da-mina",
    bio: "Ponta dos Mineradores. Dados fictícios.",
    seasons: [
      { season: "2025-26", league: "NHL", team: "Mineradores da Mina", gp: 27, g: 8, a: 7, pts: 15 },
    ],
  },
  {
    slug: "ana-poco",
    name: "Ana Poço",
    number: 31,
    pos: "G",
    shoots: "esquerda",
    height: "1,73 m",
    birth: "28 dez 2000",
    hometown: "Mina Dourada",
    team: "mineradores-da-mina",
    bio: "Goleira dos Mineradores. Dados fictícios.",
    seasons: [
      { season: "2024-25", league: "AHL", team: "Faíscas da Capital", gp: 21, g: 0, a: 0, pts: 0 },
      { season: "2025-26", league: "NHL", team: "Mineradores da Mina", gp: 13, g: 0, a: 0, pts: 0 },
    ],
  },
  {
    slug: "luna-mare",
    name: "Luna Maré",
    number: 10,
    pos: "C",
    shoots: "esquerda",
    height: "1,72 m",
    birth: "15 abr 1998",
    hometown: "Costa Oeste",
    team: "ondas-do-pacifico",
    bio: "Central das Ondas. Dados fictícios.",
    seasons: [
      { season: "2020-21", league: "AHL", team: "Marola da Costa", gp: 36, g: 11, a: 18, pts: 29 },
      { season: "2025-26", league: "NHL", team: "Ondas do Pacífico", gp: 28, g: 9, a: 15, pts: 24 },
    ],
  },
  {
    slug: "pietro-sal",
    name: "Pietro Sal",
    number: 5,
    pos: "D",
    shoots: "direita",
    height: "1,89 m",
    birth: "9 nov 1994",
    hometown: "Baía Azul",
    team: "ondas-do-pacifico",
    bio: "Defensor das Ondas, com passagem pela Espuma. Dados fictícios.",
    seasons: [
      { season: "2017-18", league: "ECHL", team: "Espuma da Baía", gp: 44, g: 5, a: 13, pts: 18 },
      { season: "2025-26", league: "NHL", team: "Ondas do Pacífico", gp: 27, g: 2, a: 8, pts: 10 },
    ],
  },
  {
    slug: "eva-quebra",
    name: "Eva Quebra",
    number: 29,
    pos: "G",
    shoots: "esquerda",
    height: "1,78 m",
    birth: "1 ago 1996",
    hometown: "Costa Oeste",
    team: "ondas-do-pacifico",
    bio: "Goleira das Ondas. Dados fictícios.",
    seasons: [
      { season: "2025-26", league: "NHL", team: "Ondas do Pacífico", gp: 16, g: 0, a: 1, pts: 1 },
    ],
  },
  {
    slug: "noa-lava",
    name: "Noa Lava",
    number: 16,
    pos: "PE",
    shoots: "esquerda",
    height: "1,86 m",
    birth: "13 jun 1999",
    hometown: "Ilha Fogo",
    team: "vulcoes-da-ilha",
    bio: "Ponta dos Vulcões. Dados fictícios.",
    seasons: [
      { season: "2025-26", league: "NHL", team: "Vulcões da Ilha", gp: 28, g: 10, a: 6, pts: 16 },
    ],
  },
  {
    slug: "tito-cinza",
    name: "Tito Cinza",
    number: 32,
    pos: "G",
    shoots: "direita",
    height: "1,88 m",
    birth: "27 out 1993",
    hometown: "Ilha Fogo",
    team: "vulcoes-da-ilha",
    bio: "Goleiro dos Vulcões. Dados fictícios.",
    seasons: [
      { season: "2025-26", league: "NHL", team: "Vulcões da Ilha", gp: 15, g: 0, a: 0, pts: 0 },
    ],
  },
];

export const games: Game[] = [
  {
    id: "nhl-101",
    league: "nhl",
    status: "final",
    timeBrasilia: "16:00",
    home: "lobos-do-porto",
    away: "falcoes-da-serra",
    homeScore: 4,
    awayScore: 2,
    arena: "Arena do Cais",
    lineup: true,
  },
  {
    id: "nhl-102",
    league: "nhl",
    status: "ao-vivo",
    timeBrasilia: "20:00",
    home: "relampagos-da-capital",
    away: "corvos-do-rio",
    homeScore: 2,
    awayScore: 2,
    arena: "Fórum Relâmpago",
    lineup: true,
    period: "2º período",
  },
  {
    id: "nhl-103",
    league: "nhl",
    status: "agendado",
    timeBrasilia: "21:30",
    home: "furacao-da-planicie",
    away: "mineradores-da-mina",
    homeScore: null,
    awayScore: null,
    arena: "Campo Aberto",
    lineup: true,
  },
  {
    id: "nhl-104",
    league: "nhl",
    status: "agendado",
    timeBrasilia: "23:00",
    home: "ondas-do-pacifico",
    away: "vulcoes-da-ilha",
    homeScore: null,
    awayScore: null,
    arena: "Maré Alta",
    lineup: false,
  },
  {
    id: "ahl-201",
    league: "ahl",
    status: "final",
    timeBrasilia: "19:00",
    home: "filhotes-do-porto",
    away: "garras-da-serra",
    homeScore: 3,
    awayScore: 1,
    arena: "Cais Menor",
    lineup: true,
  },
  {
    id: "echl-301",
    league: "echl",
    status: "agendado",
    timeBrasilia: "22:00",
    home: "crias-do-cais",
    away: "gelo-do-sul",
    homeScore: null,
    awayScore: null,
    arena: "Galpão do Cais",
    lineup: false,
  },
];

export const roundNotes = [
  {
    title: "Lobos vencem no Cais",
    body: "Os Lobos do Porto fecharam 4 a 2 sobre os Falcões. Rafael Norte marcou duas vezes no mockup desta rodada.",
    href: "/jogos/nhl-101",
  },
  {
    title: "Relâmpago e Corvos empatam",
    body: "Jogo ao vivo no 2º período, 2 a 2, no Fórum Relâmpago. Horário de Brasília.",
    href: "/jogos/nhl-102",
  },
  {
    title: "Filhotes confirmam a ponta",
    body: "Na AHL, os Filhotes do Porto venceram as Garras da Serra por 3 a 1.",
    href: "/jogos/ahl-201",
  },
];

export const gamePhotos: Record<string, { src: string; alt: string }> = {
  "nhl-101": { src: "/mock/lead-jogo.jpg", alt: "Foto fictícia do jogo entre Lobos e Falcões no Cais" },
  "nhl-102": { src: "/mock/arena-cais.jpg", alt: "Foto fictícia da arena durante Relâmpagos e Corvos" },
  "nhl-103": { src: "/mock/faceoff.jpg", alt: "Foto fictícia de faceoff antes de Furacão e Mineradores" },
  "nhl-104": { src: "/mock/detalhe-patins.jpg", alt: "Foto fictícia de patins no gelo para Ondas e Vulcões" },
  "ahl-201": { src: "/mock/goleiro.jpg", alt: "Foto fictícia do goleiro no jogo da AHL" },
  "echl-301": { src: "/mock/arena-forum.jpg", alt: "Foto fictícia da arena vazia antes do jogo da ECHL" },
};

export const homeLead = {
  kicker: "Capa da rodada",
  title: "Lobos fecham 4 a 2 no Cais",
  dek: "Rafael Norte marcou duas vezes. Placar final, 16:00 no horário de Brasília.",
  href: "/jogos/nhl-101",
  image: "/mock/lead-jogo.jpg",
  imageAlt: "Foto fictícia de dois jogadores disputando o puck no jogo de capa",
  score: "2–4",
  meta: "NHL · Final · 16:00 Brasília · Arena do Cais",
};

export const homeStories = [
  {
    kicker: "Ao vivo",
    title: "Relâmpagos e Corvos, 2 a 2",
    dek: "2º período no Fórum Relâmpago. Horário de Brasília.",
    href: "/jogos/nhl-102",
    image: "/mock/arena-cais.jpg",
    imageAlt: "Foto fictícia da arena lotada no jogo ao vivo",
  },
  {
    kicker: "Jogador",
    title: "Rafael Norte decide no Cais",
    dek: "Dois gols no mockup desta rodada. Camisa 19 dos Lobos.",
    href: "/jogadores/rafael-norte",
    image: "/mock/retrato-rafael.jpg",
    imageAlt: "Retrato fictício de Rafael Norte",
  },
  {
    kicker: "Líder",
    title: "Sofia Vento segue na frente",
    dek: "14 gols fictícios na temporada. Retrato de capa da pontuação.",
    href: "/jogadores/sofia-vento",
    image: "/mock/retrato-sofia.jpg",
    imageAlt: "Retrato fictício de Sofia Vento",
  },
  {
    kicker: "AHL",
    title: "Filhotes vencem as Garras",
    dek: "3 a 1 no Cais Menor. Final às 19:00, horário de Brasília.",
    href: "/jogos/ahl-201",
    image: "/mock/goleiro.jpg",
    imageAlt: "Foto fictícia do goleiro no jogo da AHL",
  },
];

export const roundDate = {
  strip: "TER 29 DEZ",
  stories: "29 de dezembro",
};

export function gameStripStatus(game: Game) {
  switch (game.status) {
    case "final":
      return "FINAL";
    case "ao-vivo":
      return "AO VIVO";
    case "agendado":
      return game.timeBrasilia;
    default: {
      const exhaustive: never = game.status;
      return exhaustive;
    }
  }
}

export const gameRecaps: Record<string, string> = {
  "nhl-101": "Lobos 4, Falcões 2",
  "nhl-102": "Relâmpagos 2, Corvos 2",
  "nhl-103": "Furacão x Mineradores",
  "nhl-104": "Ondas x Vulcões",
  "ahl-201": "Filhotes 3, Garras 1",
  "echl-301": "Crias x Gelo do Sul",
};

export const homeVideos = [
  {
    kind: "Highlights",
    title: "Os gols dos Lobos no Cais",
    duration: "1:12",
    href: "/jogos/nhl-101",
    image: "/mock/highlight.jpg",
    imageAlt: "Still fictício do highlight do gol dos Lobos",
  },
  {
    kind: "Para começar",
    title: "O rinque em 4 minutos",
    duration: "4:00",
    href: "/aprenda/o-rinque",
    image: "/mock/rinque.jpg",
    imageAlt: "Still fictício do vídeo iniciante sobre o rinque",
  },
];

export const aprenda = [
  {
    slug: "o-rinque",
    title: "O rinque",
    duration: "4 min",
    summary: "Zonas, linhas e o que cada marca no gelo significa para quem está chegando.",
    body: "O rinque se divide em zona defensiva, zona neutra e zona ofensiva. As linhas azuis marcam o impedimento. A linha vermelha do meio divide o gelo. Este vídeo é um bloco reservado no mockup.",
  },
  {
    slug: "posicoes",
    title: "As posições",
    duration: "5 min",
    summary: "Central, pontas, defensores e goleiro: o papel de cada um numa linha.",
    body: "Cinco jogadores de linha mais o goleiro. O central cobre o meio. As pontas trabalham as laterais. Os dois defensores protegem a frente do gol. O goleiro fecha o último espaço.",
  },
  {
    slug: "penalidades",
    title: "As penalidades",
    duration: "6 min",
    summary: "Por que o time fica com um jogador a menos e o que é power play.",
    body: "Uma penalidade menor tira um jogador por dois minutos. O outro time joga em power play. Penalidades maiores e de má conduta mudam o tempo e o banco. Texto de apoio para o vídeo placeholder.",
  },
  {
    slug: "wild-card",
    title: "O que é wild card",
    duration: "3 min",
    summary: "Como os dois melhores times fora das vagas diretas da conferência entram nos playoffs.",
    body: "Na NHL fictícia deste mockup, cada conferência classifica os três primeiros de cada divisão e mais dois wild cards. Os wild cards são os dois clubes com mais pontos entre os que não lideraram a divisão.",
  },
  {
    slug: "ahl-e-echl",
    title: "O que são AHL e ECHL",
    duration: "4 min",
    summary: "As ligas abaixo da NHL, o caminho de afiliação e por que elas aparecem na ficha do jogador.",
    body: "A AHL é a liga principal de desenvolvimento. A ECHL fica um degrau abaixo. Um jogador pode ter temporadas nas três ligas na mesma carreira. Por isso a ficha mostra uma linha por temporada e por liga.",
  },
];

export const awards = [
  { slug: "copa-aurora", name: "Copa Aurora", note: "Campeão fictício da temporada anterior: Furacão da Planície." },
  { slug: "artilheiro", name: "Troféu do Artilheiro", note: "Líder fictício de gols: Sofia Vento." },
  { slug: "goleiro", name: "Troféu do Goleiro", note: "Destaque fictício: Nina Farol." },
];

export function teamBySlug(slug: string) {
  return teams.find((team) => team.slug === slug);
}

export function playerBySlug(slug: string) {
  return players.find((player) => player.slug === slug);
}

export function gameById(id: string) {
  return games.find((game) => game.id === id);
}

export function divisionBy(league: LeagueId, slug: string) {
  return divisions.find((division) => division.league === league && division.slug === slug);
}

export function teamsInDivision(league: LeagueId, slug: string) {
  return teams
    .filter((team) => team.league === league && team.division === slug)
    .sort((a, b) => b.record.pts - a.record.pts);
}

export function gamesForTeam(slug: string) {
  return games.filter((game) => game.home === slug || game.away === slug);
}

export function recordLabel(team: Team) {
  return `${team.record.w}-${team.record.l}-${team.record.otl}`;
}

export function plusMinus(team: Team) {
  return team.record.gf - team.record.ga;
}

export function plusMinusLabel(team: Team) {
  const value = plusMinus(team);
  return value > 0 ? `+${value}` : `${value}`;
}

export function divisionPlace(team: Team) {
  const ranked = teamsInDivision(team.league, team.division);
  return ranked.findIndex((row) => row.slug === team.slug) + 1;
}

export function leagueName(id: LeagueId) {
  switch (id) {
    case "nhl":
      return "NHL";
    case "ahl":
      return "AHL";
    case "echl":
      return "ECHL";
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

export function searchAll(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const teamHits = teams
    .filter((team) => `${team.name} ${team.city} ${team.short}`.toLowerCase().includes(q))
    .map((team) => ({ href: `/times/${team.slug}`, label: team.name, kind: "Time" }));
  const playerHits = players
    .filter((player) => player.name.toLowerCase().includes(q))
    .map((player) => ({ href: `/jogadores/${player.slug}`, label: player.name, kind: "Jogador" }));
  const learnHits = aprenda
    .filter((item) => item.title.toLowerCase().includes(q))
    .map((item) => ({ href: `/aprenda/${item.slug}`, label: item.title, kind: "Aprenda" }));
  return [...teamHits, ...playerHits, ...learnHits].slice(0, 8);
}

export const seasonLeaders = {
  gols: [
    { player: "sofia-vento", value: 14 },
    { player: "ivo-marinho", value: 11 },
    { player: "hugo-faisca", value: 10 },
    { player: "noa-lava", value: 10 },
  ],
  assistencias: [
    { player: "luna-mare", value: 15 },
    { player: "rafael-norte", value: 14 },
    { player: "hugo-faisca", value: 13 },
    { player: "lia-crista", value: 12 },
  ],
  pontos: [
    { player: "sofia-vento", value: 26 },
    { player: "luna-mare", value: 24 },
    { player: "rafael-norte", value: 23 },
    { player: "hugo-faisca", value: 23 },
  ],
};
