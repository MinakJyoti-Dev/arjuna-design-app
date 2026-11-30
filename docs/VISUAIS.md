# Galeria — o que o Arjuna Design-App pode criar

Cada imagem abaixo é um mockup **ilustrativo** do tipo de resultado que as ferramentas produzem quando a IA aplica as especificações em um projeto real. Os SVG são estáticos e estão em `assets/`.

---

## 1. Dashboard claro — KPIs, tendência e tabela

Ferramentas: `design_tokens`, `layout_blueprint` (`dashboard`), `chart_spec` (`trend`), `component_spec` (`card`, `table`).

![Dashboard claro](../assets/dashboard.svg)

O que foi decidido aqui: hierarquia por tamanho, KPIs no topo, gráfico principal à esquerda e tabela de atividades abaixo; cores vêm da escala 50–950 e o eixo do gráfico começa em zero.

---

## 2. Dashboard escuro — o mesmo sistema, outro tema

Ferramentas: `design_tokens` (`mode=dark`), `contrast_check`, `motion_spec`.

![Dashboard escuro](../assets/dashboard-dark.svg)

A escala primária é recalculada para o tema escuro e o texto usa `#F2F3FA` sobre `#11131F` para manter contraste AA.

---

## 3. Sidebar, menus e command palette

Ferramentas: `component_spec` (`sidebar`, `menubar`, `command_palette`), `menu_architecture`, `platform_guide`.

![Sidebar e menus](../assets/menu-sidebar.svg)

Sidebar colapsável (240→64px), item ativo com indicador, barra de menus com atalhos e `Ctrl/Cmd+K` para busca fuzzy com `aria-activedescendant`.

---

## 4. Gráficos por intenção

Ferramentas: `chart_spec` com `comparison`, `trend`, `part-to-whole` e `relationship`.

![Gráficos](../assets/charts.svg)

Da esquerda para a direita: barras para comparar magnitudes, linha para evolução temporal, donut para composição com até 5 partes e dispersão para correlação. Cada um com legenda interativa e resumo textual equivalente.

---

## 5. Scrollbar moderna

Ferramentas: `scrollbar_spec`, `component_spec` (`scrollbar`), `motion_spec`.

![Scrollbar](../assets/scrollbar.svg)

Thumb proporcional ao viewport, overlay com fade, cantos arredondados via `background-clip: padding-box`, `overscroll-behavior: contain` e `prefers-reduced-motion`. Listas longas são virtualizadas.

---

## 6. Android / Material 3 e iOS

Ferramentas: `platform_guide` (`android`, `ios`), `code_recipe` (`flutter`, `compose`), `component_spec` (`navigation_drawer`, `form`).

![Mobile Material e iOS](../assets/mobile-material.svg)

Navigation bar com 3–5 destinos, FAB para a ação principal, alvos de toque de 48dp/44pt e safe areas respeitadas. No iOS, Large Title, tab bar e sheet com detents.

---

## 7. Tokens de cor e tipografia

Ferramentas: `design_tokens` (`palette=aurora`, `mode=both`), `contrast_check`, `export_design_system`.

![Tokens](../assets/tokens.svg)

Escala de 50 a 950, acento, superfícies, texto, borda e estados; ao lado, a escala tipográfica `display / h1 / h2 / body / caption`. O mesmo contrato sai em `tokens.json`, `tokens.css` e Tailwind.

---

## 8. Kanban e Bento grid

Ferramentas: `pattern_library` (`kanban`, `bento`), `layout_blueprint`, `motion_spec`.

![Kanban e Bento](../assets/kanban.svg)

Kanban com limites de WIP e indicador de destino no arraste; bento com ritmo visual de tiles 1×1, 2×1 e 2×2.

---

## Como transformar inspiração em código

```text
Use arjuna-design-app / design_brief product="Painel de pedidos" platform="web"
Use arjuna-design-app / design_tokens palette=ocean mode=both
Use arjuna-design-app / pattern_library pattern=dashboard
Use arjuna-design-app / layout_blueprint screen=dashboard density=comfortable
Use arjuna-design-app / chart_spec intent=trend title="Pedidos por mês"
Use arjuna-design-app / component_spec component=table framework=web-react
Use arjuna-design-app / accessibility_audit description="..."
Use arjuna-design-app / export_design_system name=painel-pedidos palette=ocean
```

O resultado é um sistema de design escrito, componentes com estados e acessibilidade, e uma base visual consistente para qualquer plataforma.
