import type { GeneratorPost } from "@/lib/generator/types"

/** Former single-frame infographic — split for IG carousel (square) readability. */
export const stackCarouselPost: GeneratorPost = {
  id: "carousel-stack-produccion",
  kind: "carousel",
  templateId: "carousel-default",
  demo: true,
  title: "Stack en producción",
  payload: {
    headline: "Un stack que ya usamos para shippear features con IA",
    intro:
      "No es el único camino — es el que nos da menos fricción de idea a deploy en proyectos nuevos. En este carrusel te mostramos dónde se va el tiempo, y cómo repartimos app, API, datos, auth, modelos y deploy cuando el feature lleva IA.",
    layoutVariant: "statement-cover",
    chrome: {
      background: "default",
      topDecoration: "line",
    },
    slides: [
      {
        id: "slide-stat",
        title: "Dónde se va el tiempo",
        eyebrow: "Antes de elegir herramientas",
        kicker:
          "Cuando el feature tiene IA, el modelo escribe rápido; el costo real aparece en criterio, integración y validar antes de mergear.",
        layoutVariant: "stat-bar",
        statBar: {
          leftPct: 72,
          leftLabel: "Criterio y integración",
          rightLabel: "Generar código",
        },
        body:
          "Escribir líneas es lo rápido. El cuello de botella sigue siendo definir qué cuenta como listo, conectar con datos y auth reales, revisar en contexto, y el último tramo antes del deploy. Por eso la mayor parte del tiempo no es “prompt” — es criterio y pruebas.",
      },
      {
        id: "slide-app-api",
        title: "App y API",
        eyebrow: "Capa de producto",
        kicker:
          "Una experiencia en el navegador y un borde que hable con el modelo sin que el front se vuelva un caos de endpoints.",
        layoutVariant: "comparison",
        comparisonItems: [
          {
            left:
              "Next.js con App Router: rutas, layouts y server components para armar pantallas sin pelear con el bundler. Nos sirve para iterar UI y dejar el streaming de respuestas donde corresponde.",
            right:
              "Vercel Functions + AI SDK: el lugar donde llamamos al modelo, hacemos streaming y manejamos tools. Un solo stack de deploy para API y front, sin inventar un backend distinto por cada experimento.",
            leftCaption: "App",
            rightCaption: "API y streaming",
          },
        ],
        body:
          "Separar “pantalla” y “llamada al modelo” nos mantiene el diff legible: el front no se llena de fetch ad hoc y el borde de streaming es explícito.",
      },
      {
        id: "slide-data-auth",
        title: "Datos y auth",
        eyebrow: "Persistencia y usuarios",
        kicker:
          "Sin datos y sin identidad clara, la IA solo genera demos; la producción empieza cuando hay sesión y esquema que aguanten.",
        layoutVariant: "comparison",
        comparisonItems: [
          {
            left:
              "Neon Postgres en serverless: ramas para preview, migraciones con herramientas que ya conocemos. Guardamos lo que importa para el producto, no solo el estado del chat.",
            right:
              "Clerk para sesiones, SSO y componentes de login. Menos tiempo armando auth a mano y más criterio para quién puede hacer qué dentro del feature.",
            leftCaption: "Datos",
            rightCaption: "Auth",
          },
        ],
        body:
          "Cuando el feature tiene IA, igual necesitás persistir preferencias, resultados y límites por usuario. Esto nos evita el “funciona en mi máquina” sin cuenta real.",
      },
      {
        id: "slide-models-deploy",
        title: "Modelos y deploy",
        eyebrow: "Modelos y borde",
        kicker:
          "Una sola forma de hablar con proveedores y un pipeline de deploy que ya confiamos; menos sorpresas en prod.",
        layoutVariant: "comparison",
        comparisonItems: [
          {
            left:
              "AI Gateway: un punto de entrada para modelos, rutas y límites sin repartir API keys por repo. Cambiamos de proveedor o modelo sin reescribir todo el cliente.",
            right:
              "Vercel para el mismo deploy: preview por PR, edge donde tiene sentido, y el mismo flujo que el resto del front. Menos “otro servidor” que nadie quiere mantener.",
            leftCaption: "Modelos",
            rightCaption: "Deploy",
          },
        ],
        body:
          "El stack no es dogma: es el que nos da menos fricción de idea a deploy. Si en tu equipo ya usan otro borde, llevá la misma idea — criterio claro, datos reales, y un camino corto a producción.",
      },
    ],
    cta: "Más en ailabs.sv",
  },
}
