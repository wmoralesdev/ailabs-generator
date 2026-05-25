import type { GeneratorPost } from "@/lib/generator/types"

export const miniTutorialPost: GeneratorPost = {
  id: "mini-tutorial-chat-route",
  kind: "miniTutorial",
  templateId: "mini-tutorial-default",
  demo: true,
  title: "API de chat mínima",
  payload: {
    headline: "Tu primer endpoint de chat con streaming en cuatro pasos",
    steps: [
      {
        step: 1,
        title: "Dependencias",
        body: "pnpm add ai @ai-sdk/react — el SDK y el hook del cliente.",
      },
      {
        step: 2,
        title: "Ruta en el servidor",
        body: "app/api/chat/route.ts: streamText con el modelo que elijas (vía gateway o provider).",
      },
      {
        step: 3,
        title: "Cliente",
        body: "En el componente: useChat con la URL del API. Los mensajes van y vienen tipados.",
      },
      {
        step: 4,
        title: "Probar",
        body: "pnpm dev, abrí la página del chat y mandá un mensaje. Si ves texto en vivo, listo.",
      },
    ],
  },
}
