import type { GeneratorPost } from "@/lib/generator/types"

export const spoilerPost: GeneratorPost = {
  id: "spoiler-buildathon-julio",
  kind: "spoiler",
  templateId: "spoiler-default",
  demo: true,
  title: "Anuncio próximo",
  payload: {
    teaser: "San Salvador — julio",
    spoilerText: "Cursor Buildathon",
    hint: "Un día completo: equipos, mentorías y demo final. Cupos limitados; avisamos primero por acá y por la lista.",
    revealDate: "Calendario y registro — próximamente",
    layoutVariant: "sparse-brand",
    partner: "cursor",
    chrome: {
      background: "dark-editorial",
      topDecoration: "line",
    },
  },
}
