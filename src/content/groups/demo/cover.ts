import type { GeneratorPost } from "@/lib/generator/types"

export const coverPost: GeneratorPost = {
  id: "cover-comunidad-sv",
  kind: "cover",
  templateId: "cover-default",
  demo: true,
  title: "Comunidad regional",
  payload: {
    layoutVariant: "statement-cover",
    eyebrow: "Ai /abs SV",
    headline: "Construir con IA desde Centroamérica, sin pedir permiso",
    subhead:
      "Comunidad, talleres y espacio real para quien codea, diseña o recién empieza. Acá el gatekeeping sobra.",
    imageUrl: "/images/walter-morales.webp",
    chrome: {
      background: "default",
      topDecoration: "line",
    },
  },
}
