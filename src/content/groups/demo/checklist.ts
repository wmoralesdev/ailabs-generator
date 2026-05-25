import type { GeneratorPost } from "@/lib/generator/types"

export const checklistPost: GeneratorPost = {
  id: "checklist-merge-day",
  kind: "checklist",
  templateId: "checklist-default",
  demo: true,
  title: "Antes de mergear",
  payload: {
    headline: "Checklist rápido después de una sesión larga con el agente",
    layoutVariant: "editorial-checklist",
    chrome: {
      background: "default",
      topDecoration: "line",
    },
    items: [
      { text: "Leí cada archivo del diff, no solo los que el resumen marcó", checked: true },
      { text: "Corrí la app y el flujo que toqué (no solo el caso feliz)", checked: true },
      { text: "Los tests que importan siguen pasando en local", checked: false },
      { text: "No quedaron secretos, URLs internas ni API keys en el branch", checked: true },
      { text: "El mensaje del commit o el PR explica el por qué del cambio", checked: false },
    ],
  },
}
