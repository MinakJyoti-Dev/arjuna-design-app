<div align="center">

<img src="assets/banner.svg" alt="Arjuna Design-App — IA sênior de design de aplicativos" width="100%">

# Arjuna Design-App

**De ideia a sistema de design completo: 18 ferramentas para a IA projetar, revisar e documentar interfaces de verdade.**

`MCP · stdio` · `Node 18+` · `18 ferramentas` · `9 plataformas` · `18 componentes` · `6 paletas` · `9 padrões` · `WCAG 2.2 AA` · `MIT`

</div>

---

## O que é

Um servidor MCP (Model Context Protocol, via stdio) que dá à IA conectada o repertório de um designer/engenheiro sênior: tokens, componentes, menus, scrollbars, gráficos, layout, motion, acessibilidade, tendências e código pronto para React, Flutter, WinUI, Qt, GTK, Compose e SwiftUI.

Ele **não desenha sozinho**: ele entrega especificações, código, decisões e auditorias para que a IA construa a interface no seu projeto — em Windows, Linux, Android, iOS, macOS, Web, Electron ou Flutter.

> Exemplo: peça `design_tokens` com a paleta `aurora`, depois `layout_blueprint` para `dashboard`, `chart_spec` para `trend` e `accessibility_audit` no resultado. Você sai com contrato de design, wireframe, gráfico configurado e nota de acessibilidade.

## Instalação

```bash
# 1. copie a pasta do servidor
git clone https://github.com/MinakJyoti-Dev/arjuna-design-app.git

# 2. instale a dependência única
cd arjuna-design-app/mcp
npm install

# 3. registre no cliente MCP (ex.: OpenCode), em ~/.config/opencode/opencode.json
```

```json
{
  "mcp": {
    "arjuna-design-app": {
      "type": "local",
      "command": ["node", "C:/caminho/arjuna-design-app/mcp/src/index.js"],
      "enabled": true
    }
  }
}
```

No OpenBot: **Configuração → Ferramentas/MCP → adicionar servidor stdio** apontando para o mesmo `index.js`.

Teste rápido: `cd mcp && npm test`.

## Como chamar

A forma mais simples é citar o servidor e a ferramenta na conversa:

```text
Use arjuna-design-app / tool_status
Use arjuna-design-app / design_tokens com palette aurora e mode both
Use arjuna-design-app / component_spec para button em React
Use arjuna-design-app / menu_architecture com structure "Arquivo:Novo (Ctrl+N), Abrir (Ctrl+O) | Editar:Desfazer (Ctrl+Z)"
```

## As 18 ferramentas

| Ferramenta | Para que serve | Gatilho típico |
|---|---|---|
| `tool_status` | Estado do servidor, limites e catálogos | “o que você tem?” |
| `design_brief` | Briefing: IA, princípios, fluxos, telas, critérios | início de projeto |
| `design_tokens` | Cores 50–950, tipo, espaço, raio, sombra, motion | padronizar o visual |
| `contrast_check` | Contraste WCAG AA/AAA entre duas cores | validar texto/fundo |
| `platform_guide` | Regras de Fluent, Adwaita, Kirigami, Material 3, iOS, macOS, Web, Electron, Flutter | adaptar por plataforma |
| `component_spec` | Especificação de 18 componentes com estados e código | construir componente |
| `menu_architecture` | Árvore de menus, atalhos, ARIA e código Electron/Web | menu da aplicação |
| `scrollbar_spec` | Scrollbar suave, overlay e acessível | listas longas |
| `chart_spec` | Tipo de gráfico por intenção + config Chart.js/ECharts | dashboard de dados |
| `layout_blueprint` | Wireframe ASCII, grid CSS e breakpoints | organizar uma tela |
| `motion_spec` | Curvas, durações, spring e reduced motion | micro-interações |
| `accessibility_audit` | Auditoria WCAG 2.2 AA heurística | antes de entregar |
| `design_review` | Revisão Nielsen com nota e ações | revisão de produto |
| `pattern_library` | 9 padrões de layout e interação | escolher estrutura |
| `trend_radar` | Tendências curadas até 2026 | inspiração atual |
| `code_recipe` | Receita de código por framework | implementar |
| `web_design_lookup` | Consulta HTTPS a fontes oficiais | checar documentação |
| `export_design_system` | Grava `tokens.json`, `tokens.css`, `components.md` e README | fechar o sistema |

O guia completo, com parâmetros, exemplos e saídas, está em [docs/FERRAMENTAS.md](docs/FERRAMENTAS.md).

## O que ele pode criar

<p align="center">
  <img src="assets/dashboard.svg" alt="Dashboard claro com KPIs, gráfico de tendência e tabela" width="80%">
</p>

<p align="center">
  <img src="assets/dashboard-dark.svg" alt="Dashboard escuro com tokens aurora" width="80%">
</p>

<p align="center">
  <img src="assets/menu-sidebar.svg" alt="Sidebar, menu e command palette" width="80%">
</p>

<p align="center">
  <img src="assets/charts.svg" alt="Gráficos de barra, linha, donut e dispersão" width="80%">
</p>

Mais exemplos — incluindo scrollbars, mobile Material 3, kanban, bento e escala de tokens — em [docs/VISUAIS.md](docs/VISUAIS.md).

## Fluxo recomendado

```mermaid
flowchart LR
  A[design_brief] --> B[design_tokens]
  B --> C[pattern_library] --> D[layout_blueprint]
  D --> E[component_spec] --> F[code_recipe]
  F --> G[chart_spec / menu_architecture / scrollbar_spec]
  G --> H[accessibility_audit] --> I[design_review]
  I --> J[export_design_system]
```

## Segurança

- `web_design_lookup` aceita **apenas HTTPS** e uma allowlist de domínios oficiais (MDN, W3C, Material, Fluent, Apple, GNOME, KDE, web.dev...). Conteúdo baixado é tratado como **dado não-confiável**.
- `export_design_system` só escreve dentro de `exports/`; nomes são sanitizados.
- Nenhuma ferramenta executa código arbitrário nem abre rede além do lookup permitido.

## Estrutura

```text
mcp/src/index.js          # as 18 ferramentas
mcp/knowledge/            # plataformas, componentes, paletas, padrões, tendências
mcp/test-client.mjs       # verificação das ferramentas
docs/FERRAMENTAS.md       # uso detalhado de cada ferramenta
docs/VISUAIS.md           # galeria do que pode ser criado
assets/                   # mockups SVG da galeria
```

## Licença

MIT. Use, adapte e publique à vontade — com os devidos créditos.
