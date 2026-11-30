import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const transport = new StdioClientTransport({ command: "node", args: ["src/index.js"] });
const client = new Client({ name: "arjuna-design-app-test", version: "0.1.0" });
await client.connect(transport);
const tools = await client.listTools();
console.log("TOOLS:", tools.tools.length, tools.tools.map((t) => t.name).join(", "));
const calls = [
  ["tool_status", {}],
  ["design_brief", { product: "Gerenciador de tarefas", platform: "windows" }],
  ["design_tokens", { palette: "aurora", mode: "both" }],
  ["contrast_check", { foreground: "#151728", background: "#FFFFFF" }],
  ["platform_guide", { platform: "android", topic: "scroll" }],
  ["component_spec", { component: "button", framework: "react" }],
  ["menu_architecture", { structure: "Arquivo:Novo (Ctrl+N),Salvar (Ctrl+S),Sair|Editar:Desfazer (Ctrl+Z),Refazer (Ctrl+Y)" }],
  ["scrollbar_spec", { platform: "web" }],
  ["chart_spec", { intent: "trend", title: "Vendas" }],
  ["layout_blueprint", { screen: "dashboard" }],
  ["motion_spec", { use: "button" }],
  ["accessibility_audit", { code: "<div onclick='x()'>OK</div><img src='a.png'>" }],
  ["design_review", { description: "Dashboard com loading, salvar, desfazer, tokens, validação e atalhos Ctrl+K" }],
  ["pattern_library", {}],
  ["trend_radar", { query: "motion" }],
  ["code_recipe", { framework: "web-react-tailwind", component: "button" }],
  ["export_design_system", { name: "teste-mcp" }],
];
for (const [name, args] of calls) {
  const r = await client.callTool({ name, arguments: args });
  console.log(name, "=>", JSON.stringify(r).slice(0, 260));
}
await client.close();
process.exit(0);
