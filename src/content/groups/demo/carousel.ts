import type { GeneratorPost } from "@/lib/generator/types"

export const carouselPost: GeneratorPost = {
  id: "carousel-ship-con-ia",
  kind: "carousel",
  templateId: "carousel-default",
  demo: true,
  title: "Ship con IA",
  payload: {
    headline: "Lo que nadie te dice al meter IA en tu repo",
    intro:
      "Cinco slides: la frase que escuchamos en cada meetup, el antes/después que sí importa, dónde se va el tiempo, los fallos que vimos en proyectos reales, y el flujo mínimo que usamos antes de mergear.",
    imageUrl: "/partners/cursor-logo-dark.svg",
    layoutVariant: "statement-cover",
    chrome: {
      background: "default",
      topDecoration: "line",
    },
    slides: [
      {
        id: "slide-quote",
        title: "La frase",
        layoutVariant: "quote",
        quote:
          "Si el diff lo escribió la IA y vos no lo leíste, el bug también es tuyo.",
        quoteAttribution: "— algo que repetimos en cada revisión de código",
        chrome: {
          topDecoration: "none",
        },
      },
      {
        id: "slide-compare",
        title: "Prompt largo vs criterio claro",
        layoutVariant: "comparison",
        comparisonItems: [
          {
            left: "Prompt de diez páginas sin definir qué cuenta como ‘listo’.",
            right: "Comportamiento esperado, tests que deben pasar, y quién aprueba.",
            leftCaption: "Así no",
            rightCaption: "Mejor",
          },
        ],
        body:
          "Cuanto menos inventa el modelo en el vacío, menos sorpresas en producción.",
      },
      {
        id: "slide-stat",
        title: "Dónde se va el tiempo",
        layoutVariant: "stat-bar",
        statBar: {
          leftPct: 78,
          leftLabel: "Integrar y validar",
          rightLabel: "Generar código",
        },
        body:
          "Escribir líneas es lo rápido. El cuello de botella sigue siendo criterio, pruebas y el último tramo antes del deploy.",
      },
      {
        id: "slide-failures",
        title: "Tres modos de fallo",
        layoutVariant: "failure-modes",
        failureItems: [
          {
            label: "Supuesto incorrecto que viaja en cada PR",
            sublabel: "nadie frenó la premisa al inicio",
          },
          {
            label: "Tests verdes, producto gris",
            sublabel: "cubre el happy path, no el usuario real",
          },
          {
            label: "Review por encima del hombro",
            sublabel: "LGTM sin leer el diff completo",
          },
        ],
      },
      {
        id: "slide-flow",
        title: "Flujo mínimo",
        layoutVariant: "diagram",
        graphItems: [
          {
            kind: "nodeLink",
            nodes: [
              { id: "idea", label: "Idea" },
              { id: "spec", label: "Criterio" },
              { id: "ship", label: "Ship" },
            ],
            edges: [
              { from: "idea", to: "spec" },
              { from: "spec", to: "ship" },
            ],
          },
        ],
        body: "Sin criterio claro entre idea y ship, la IA solo acelera el desorden.",
      },
    ],
    cta: "Más en ailabs.sv",
  },
}
