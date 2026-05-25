import type { GeneratorPost } from "@/lib/generator/types"

export const commandCardPost: GeneratorPost = {
  id: "command-pnpm-audit-fix",
  kind: "commandCard",
  templateId: "command-card-default",
  demo: true,
  title: "Auditar dependencias",
  payload: {
    command: "pnpm audit --fix",
    label: "pnpm",
    description:
      "Lista vulnerabilidades conocidas en tu lockfile y aplica fixes compatibles (versiones que no rompen el rango). Revisá el diff antes de commitear.",
    tip: "Corré pnpm audit sin --fix primero si querés ver el reporte sin tocar package.json",
    warning: "Algunos CVE piden major bump; --fix no siempre alcanza",
  },
}
