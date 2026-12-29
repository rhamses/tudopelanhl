# Tudo Pela NHL

Mockup clicável da estrutura do site, em português. Todos os times, jogadores, jogos e números são **fictícios**. O app não consulta APIs da NHL, da AHL nem da ECHL.

A pasta `calendario/` guarda o protótipo antigo de calendário do dia. O site que abre na raiz é este mockup.

## Como rodar

```sh
npm install
npm run dev
```

O servidor de desenvolvimento sobe em `http://127.0.0.1:4321`.

O visual combina o layout editorial do site local (fundo pedra, serif, listas finas) com a marca pública: mascote de puck, wordmark horizontal e malha no cabeçalho.

## Mapa

- `/` rodada
- `/nhl`, `/nhl/atlantica`, `/nhl/metropolitana`, `/nhl/central`, `/nhl/pacifica`
- `/ahl` e divisões Atlantic, North, Central, Pacific
- `/echl` e divisões North, South, Central, Mountain
- `/times/[slug]`, `/jogadores/[slug]`, `/jogos/[id]`
- `/aprenda` e páginas de vídeo
- `/dados` classificação e líderes
- `/arenas`, `/premios`

Menu, busca, filtro da rodada e recorte de Dados usam HTMX e Alpine.js.
