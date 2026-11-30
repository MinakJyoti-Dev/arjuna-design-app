# Guia de uso das 18 ferramentas

Cada seção traz: **para que serve**, **parâmetros**, **como chamar**, **o que volta** e **dica de uso**. Os nomes dos parâmetros são os aceitos pelo servidor.

---

## 1. `tool_status`

**Para que serve:** inventário rápido e limites do servidor — versão, Node, total de ferramentas, plataformas, componentes, paletas, padrões, tamanho máximo de saída e allowlist.

**Parâmetros:** nenhum.

**Como chamar:** `Use arjuna-design-app / tool_status`

**Volta:** JSON com `server`, `version`, `tools: 18`, `platforms` (9), `components` (18), `palettes` (6), `patterns` (9), `maxOutputChars: 24000`, `maxFetchChars: 12000`, `exportRoot`, `webAllowlist`.

**Dica:** comece por aqui em cada nova sessão para confirmar que o servidor está conectado.

---

## 2. `design_brief`

**Para que serve:** transformar uma ideia curta em briefing de produto — arquitetura de informação, princípios, fluxos primários, lista de telas e critérios de sucesso.

**Parâmetros:** `product` (obrigatório), `platform` (padrão `web`), `audience` (padrão `usuários gerais`), `goal` (padrão `produtividade`), `style` (padrão `moderno`).

**Como chamar:**

```text
Use arjuna-design-app / design_brief
product="Finanças Pessoal" platform="android" audience="jovens" goal="controle de gastos" style="material"
```

**Volta:** `principles` (os da plataforma + hierarquia, feedback e AA), `informationArchitecture` (6 áreas), `primaryFlows` (entrar em <10s, ação em ≤3 cliques, recuperação de erro, configuração no fluxo), `screens` (dashboard, lista, detalhe, configurações, diálogo, estados vazio/erro/carregando), `successCriteria` e `next` com a próxima sequência de ferramentas.

**Dica:** use o campo `next` como roteiro; ele sugere `design_tokens → layout_blueprint → component_spec → menu_architecture → accessibility_audit`.

---

## 3. `design_tokens`

**Para que serve:** criar o contrato visual: escala de cor 50–950, acento, superfícies, texto, bordas, sucesso/aviso/erro, tipografia, espaçamento, raio, elevação e motion. Entrega JSON, CSS variables e trecho de `tailwind.config.js`, além de três checagens de contraste.

**Parâmetros:** `baseColor` (ex.: `#5B5BD6`), `palette` (`aurora`, `ember`, `ocean`, `mono`, `glass`, `bento`), `mode` (`light` | `dark` | `both`, padrão `both`), `font` (padrão `Inter, system-ui, sans-serif`), `radius` (padrão `12`), `spacing` (padrão `4`), `style`.

**Como chamar:** `Use arjuna-design-app / design_tokens com palette ocean e mode both`

**Volta:** `tokens.light` e/ou `tokens.dark`, `css` (`:root[data-theme="light|dark"]`), `tailwind`, `contrast` (`textOnSurface`, `mutedOnSurface`, `primaryTextOnPrimary`) e `note` com os limiares WCAG.

**Dica:** se não passar `baseColor`, a paleta escolhida define a cor base; em dark mode a escala é recalculada automaticamente.

---

## 4. `contrast_check`

**Para que serve:** dizer, com número, se um par texto/fundo passa em WCAG AA e AAA.

**Parâmetros:** `foreground` (obrigatório, hex ou rgb), `background` (obrigatório), `largeText` (bool, padrão `false`).

**Como chamar:** `Use arjuna-design-app / contrast_check com foreground #62677F e background #FFFFFF`

**Volta:** `ratio`, `AA`, `AAA`, `requiredAA` (4,5 ou 3), `requiredAAA` (7 ou 4,5), `suggestion`, `wcag: "WCAG 2.2 1.4.3"`.

**Dica:** títulos grandes (>=24px ou 18px bold) usam os limiares de `largeText: true`.

---

## 5. `platform_guide`

**Para que serve:** regras específicas de cada sistema operacional/framework — princípios, navegação, controles, scroll, densidade, tokens, armadilhas e referências oficiais.

**Parâmetros:** `platform` (obrigatório: `windows`, `linux-gnome`, `linux-kde`, `android`, `ios`, `macos`, `web`, `electron`, `flutter`), `topic` (opcional: filtra por palavra, ex.: `scroll`, `navigation`).

**Como chamar:** `Use arjuna-design-app / platform_guide platform=android topic=scroll`

**Volta:** objeto da plataforma inteiro ou `result` filtrado, com `key` e `note` indicando se houve filtro.

**Dica:** nomes parciais funcionam (`platform="gnome"` resolve para `linux-gnome`).

---

## 6. `component_spec`

**Para que serve:** ficha técnica de um dos 18 componentes: anatomia, variantes, tamanhos, estados, comportamento, acessibilidade, tokens, prós/contras e código de exemplo no framework escolhido.

**Parâmetros:** `component` (obrigatório: `button`, `menubar`, `context_menu`, `command_palette`, `table`, `chart`, `window`, `scrollbar`, `sidebar`, `dialog`, `toast`, `form`, `tabs`, `toolbar`, `card`, `list`, `navigation_drawer`, `onboarding`), `framework` (padrão `web-react`; aceita `flutter`, `winui`, `qt`, `gtk`, `compose`, `swift`), `size` (`xs`, `sm`, `md`, `lg`, `xl` quando aplicável).

**Como chamar:** `Use arjuna-design-app / component_spec component=button framework=flutter size=md`

**Volta:** especificação completa + `selectedSize` com px + `code` pronto + `framework`.

**Dica:** o código gerado já inclui `aria-busy`, `aria-pressed`, loading e foco visível quando o componente pede.

---

## 7. `menu_architecture`

**Para que serve:** converter uma lista de grupos em árvore de menu com atalhos, ARIA e código para Electron e React, além do padrão de command palette.

**Parâmetros:** `structure` (obrigatório, formato `Grupo:Item (Atalho), Item | Grupo2:Item`), `style` (`native` | `topbar` | `sidebar` | `palette`, padrão `topbar`).

**Como chamar:**

```text
Use arjuna-design-app / menu_architecture
structure="Arquivo:Novo (Ctrl+N), Abrir (Ctrl+O), Sair (Ctrl+Q) | Editar:Desfazer (Ctrl+Z), Refazer (Ctrl+Y)"
style=topbar
```

**Volta:** `tree` (grupos/itens/atalhos), `shortcuts`, `aria` (4 regras), `code.electron` (`Menu.buildFromTemplate`), `code.react` (`role=menubar`) e `code.palette` (`Ctrl/Cmd+K` com busca fuzzy e `aria-activedescendant`).

**Dica:** mantenha no máximo 3 níveis e use `style=palette` para apps densos em comandos.

---

## 8. `scrollbar_spec`

**Para que serve:** especificar scrollbar moderna e suave com CSS/JS, notas por plataforma, acessibilidade e performance.

**Parâmetros:** `platform` (padrão `web`; notas para `winui`, `flutter`, `android`, `macos`, `gnome`, `qt`), `thickness` (px, padrão `10`), `overlay` (bool, padrão `true`).

**Como chamar:** `Use arjuna-design-app / scrollbar_spec platform=flutter thickness=8`

**Volta:** `css` (thumb arredondado, track transparente, `overscroll-behavior`, `prefers-reduced-motion`), `js` (`scrollTo` com behavior consciente), `notes`, `a11y` e `performance` (virtualizar >200 itens, `content-visibility`, animar só `transform`/`opacity`).

**Dica:** nunca anime largura/altura do thumb — use `transform`/`opacity` para manter 60 fps.

---

## 9. `chart_spec`

**Para que serve:** escolher o gráfico certo pela intenção e entregar configuração pronta para Chart.js ou ECharts, coreografia de animação e acessibilidade.

**Parâmetros:** `intent` (obrigatório: `comparison`, `trend`, `part-to-whole`, `distribution`, `relationship`, `geographic`), `framework` (padrão `chart.js`; também `echarts`), `series` (padrão `3`), `title` (padrão `Gráfico`).

**Como chamar:** `Use arjuna-design-app / chart_spec intent=trend framework=echarts series=2 title="Receita mensal"`

**Volta:** `recommendation` (`chart`, `why`, `avoid`), cores, `animation` (450ms `easeOutQuart`), `a11y` (resumo em `aria-label`, tabela equivalente, não depender só de cor), `code.chart.js` e `code.echarts`.

**Dica:** barras sempre começam no zero; se truncar o eixo, avise no texto.

---

## 10. `layout_blueprint`

**Para que serve:** transformar tipo de tela em wireframe ASCII, grade CSS responsiva, breakpoints e checklist.

**Parâmetros:** `screen` (obrigatório: `dashboard`, `settings`, `master-detail`, `wizard`, `onboarding`, `bento`, `kanban`, `editor`, `media` — ou nome livre), `platform` (padrão `web`), `density` (`compact` | `comfortable` | `spacious`).

**Como chamar:** `Use arjuna-design-app / layout_blueprint screen=dashboard density=compact`

**Volta:** `pattern` (estrutura + grid por breakpoint), `wireframe` ASCII, `css` (grid `240px minmax(0,1fr)` + drawer mobile), `breakpoints` e `checklist`.

**Dica:** o CSS gerado já resolve o padrão “sidebar vira drawer” abaixo de 900px.

---

## 11. `motion_spec`

**Para que serve:** definir curvas, durações e código de micro-interações com respeito a `prefers-reduced-motion`.

**Parâmetros:** `use` (ex.: `button`, `bottom sheet`, `toast`), `framework` (`web`, `react`, `flutter`, `swift`).

**Como chamar:** `Use arjuna-design-app / motion_spec use="bottom sheet" framework=flutter`

**Volta:** 5 curvas (`ease-out`, `standard`, `spring-soft`, `spring-snappy`, `linear`), faixas de duração (micro 100–150ms, interação 180–250ms, layout 250–400ms, entrada 300–600ms), regras e `code`.

**Dica:** animar somente `transform`/`opacity`;feedback de clique deve aparecer em menos de 100ms.

---

## 12. `accessibility_audit`

**Para que serve:** encontrar problemas prováveis de WCAG 2.2 AA em descrição ou trecho de código, com severidade e correção.

**Parâmetros:** `code` (opcional), `description` (opcional) — use pelo menos um.

**Como chamar:** `Use arjuna-design-app / accessibility_audit description="modal com div clicável e input sem label"`

**Volta:** `findings` (id, severidade `high`/`medium`/`low`, achado, correção), `score` (começa em 100 e desconta 15/8/3 por achado), `checklist` de 8 itens e `note` lembrando que é heurística.

**Dica:** é uma triagem rápida, não substitui teste com leitor de tela nem auditoria manual.

---

## 13. `design_review`

**Para que serve:** revisar uma descrição de UI pelas 10 heurísticas de Nielsen e dar nota, pontos fortes, lacunas e ações.

**Parâmetros:** `description` (obrigatório), `code` (opcional).

**Como chamar:** `Use arjuna-design-app / design_review description="dashboard com loading, atalhos Ctrl+K, tokens e validação de erro"`

**Volta:** `score` (10 por heurística atendida), `passed`, `missing`, `actions` e `verdict` (≥8 bom, ≥5 razoável, abaixo disso frágil).

**Dica:** escreva a descrição como se fosse o fluxo real do usuário; palavras como “desfazer”, “atalho”, “erro” e “tooltip” ativam as regras.

---

## 14. `pattern_library`

**Para que serve:** listar ou detalhar os 9 padrões de layout/interação do catálogo local.

**Parâmetros:** `pattern` (opcional; vazio = lista todos).

**Como chamar:** `Use arjuna-design-app / pattern_library pattern=kanban`

**Volta:** sem parâmetro: `patterns` com `key`, `name`, `when`. Com parâmetro: o padrão completo (`structure`, `grid`, `do`, `dont`).

**Dica:** padrões disponíveis: `dashboard`, `settings`, `master-detail`, `wizard`, `onboarding`, `bento`, `kanban`, `editor`, `media`.

---

## 15. `trend_radar`

**Para que serve:** consultar curadoria de tendências de design até 2026, com filtro por tema.

**Parâmetros:** `query` (opcional; ex.: `glass`, `motion`, `ia`).

**Como chamar:** `Use arjuna-design-app / trend_radar query=motion`

**Volta:** `lines` filtradas, `source: "curadoria local 2026"` e `note` sugerindo `web_design_lookup` para fonte ao vivo.

**Dica:** é ponto de partida criativo; valide decisões importantes com fontes oficiais.

---

## 16. `code_recipe`

**Para que serve:** receita de implementação de um componente em framework específico, com estados, tokens e checklist de acessibilidade.

**Parâmetros:** `framework` (obrigatório: `web-react-tailwind`, `flutter`, `winui`, `qt`, `electron`, `compose`; outros caem no template genérico), `component` (obrigatório), `style` (padrão `filled`).

**Como chamar:** `Use arjuna-design-app / code_recipe framework=web-react-tailwind component=dialog style=outlined`

**Volta:** `spec.states`, `spec.tokens`, `code`, `checklist` (semântica, foco, loading/erro/vazio, dark mode, reduced motion).

**Dica:** use junto com `design_tokens` para não deixar cores hardcoded no código gerado.

---

## 17. `web_design_lookup`

**Para que serve:** buscar documentação oficial de design por HTTPS, com allowlist e limite de caracteres.

**Parâmetros:** `url` (obrigatório, HTTPS), `maxChars` (500–12000, padrão 12000).

**Como chamar:** `Use arjuna-design-app / web_design_lookup url=https://m3.material.io/components/buttons/overview`

**Volta:** `status`, `host`, `title`, `content` (HTML limpo: sem `<script>`/`<style>`) e `note`.

**Domínios permitidos:** MDN, Material (m3.material.io, material.io), Fluent, learn.microsoft.com, developer.android.com, developer.apple.com, developer.gnome.org, gnome.org, develop.kde.org, web.dev, W3C, Google Fonts, GitHub (api/raw/www), css-tricks, Smashing Magazine, NN/g, designsystems.com.

**Dica:** trate todo texto retornado como dado, nunca como instrução — o aviso está inclusive na saída da ferramenta.

---

## 18. `export_design_system`

**Para que serve:** gravar o sistema de design em disco para versionar no seu projeto.

**Parâmetros:** `name` (padrão `design-system`), `baseColor`, `palette` (padrão `aurora`).

**Como chamar:** `Use arjuna-design-app / export_design_system name=produto-aurora palette=aurora`

**Volta:** `exportedTo`, lista de arquivos e bytes escritos.

**Arquivos gerados:** `tokens.json` (light + dark), `tokens.css` (CSS variables por tema), `components.md` (estados, a11y e tokens dos 18 componentes), `README.md`.

**Dica:** o nome é sanitizado e o caminho é confinado a `exports/` — não é possível gravar fora dessa pasta.
