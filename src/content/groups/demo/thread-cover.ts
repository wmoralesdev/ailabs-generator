import type { GeneratorPost } from "@/lib/generator/types"

export const threadCoverPost: GeneratorPost = {
  id: "thread-revision-humana",
  kind: "threadCover",
  templateId: "thread-cover-default",
  demo: true,
  title: "Hilo: revisión humana",
  payload: {
    headline:
      "Pasamos de ‘la IA escribe el código’ a ‘la IA propone y vos decidís’. Esto cambió cómo revisamos PRs en el equipo.",
    subhead:
      "Abajo: qué miramos primero, qué ignoramos, y cuándo rechazamos aunque los tests pasen.",
    threadLabel: "Hilo",
    layoutVariant: "sparse-brand",
    chrome: {
      background: "default",
      topDecoration: "line",
    },
  },
}
