# Tendências de design de aplicativos (curadoria 2026)

Base curada localmente. Não é dado ao vivo; use `web_design_lookup` para consultar fontes oficiais quando precisar de algo atualizado.

1. **Adaptive / spatial interfaces** — layouts que mudam por breakpoint, foldable, janelas redimensionáveis; safe areas e posture-aware (Android, Windows, visionOS).
2. **Material 3 Expressive e Fluent 2** — formas mais orgânicas, motion com propósito, dynamic color, tipografia variável.
3. **Glass e translucency controlada** — Mica/Acrylic (Windows), vibrancy (macOS), blur com contraste preservado; nunca translucidez sobre texto crítico sem backdrop suficiente.
4. **Bento grids** — densidade informativa com hierarquia por tamanho de tile; comum em dashboards e landing pages de produto.
5. **Motion com significado** — spring physics, shared-element transitions, skeleton→content, reduced-motion como padrão respeitado.
6. **Command-first UX** — Cmd/Ctrl+K, paletas de comando, atalhos descobríveis, search como navegação.
7. **AI-native UI** — estados de streaming, confirmação de ações do agente, diff de propostas, affordances de "human in the loop", sinalização clara de incerteza.
8. **Variable fonts e tipos expressivos** — eixo de peso/largura, optical sizing, melhor performance com um arquivo.
9. **Data-dense mas legível** — tabelas virtualizadas, gráficos com tooltip acessível, dark mode bem calibrado, contraste AA.
10. **Micro-interações com estado** — botões com loading inline, undo em toast, toggle com feedback háptico/visual.
11. **Scrollbar overlay e listas infinitas responsáveis** — virtualização, content-visibility, indicadores apenas quando necessário.
12. **Acessibilidade como requisito** — WCAG 2.2 AA, focus visível,aria, movement reduction, touch targets 44-48px.
13. **Sustentabilidade e performance percebida** — menos bytes, GPU-composited animations, hydrate incremental.
14. **Design tokens como contrato** — JSON → CSS/Flutter/Compose, temas claros/escuros por token, versionamento.

Regras de ouro: consistência > novidade; clareza > densidade; feedback imediato; nunca esconder estado destrutivo; sempre oferecer saída.
