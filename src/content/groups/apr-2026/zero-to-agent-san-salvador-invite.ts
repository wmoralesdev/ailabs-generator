import type { GeneratorPost } from "@/lib/generator/types"

/** Copy aligned with ailabs-events/2026-04-25-zero-to-agent-san-salvador/luma.md */
export const zeroToAgentSanSalvadorInvitePost: GeneratorPost = {
  id: "invite-2026-04-25-zero-to-agent-san-salvador",
  kind: "invite",
  templateId: "invite-default",
  demo: false,
  title: "Zero to Agent: San Salvador",
  payload: {
    eyebrow: "ZERO TO AGENT",
    headline: "Zero to Agent: San Salvador",
    date: "25 de abril, 2026",
    time: "15:00–18:00",
    location: "Universidad Francisco Gavidia (UFG), San Salvador",
    audience:
      "Diseño, marketing, comunicación, negocios, devs, estudiantes y equipos mixtos. No hace falta ser experto en código ni en IA.",
    description:
      "Si te interesa la IA y no sabés si eso es solo para devs, este encuentro también es para vos. Semana global con v0 y Vercel; hub local en la UFG con Ai /abs. Laptop cargada.",
    cta: "Registro en Luma →",
    partner: "v0",
  },
}
