import type { GeneratorPost } from "@/lib/generator/types"

/** Facts from ailabs-events/2026-05-02-zero-to-agent-ciudad-de-guatemala (summary + comms; luma.md TBD) */
export const zeroToAgentGuatemalaInvitePost: GeneratorPost = {
  id: "invite-zero-to-agent-ciudad-de-guatemala",
  kind: "invite",
  templateId: "invite-default",
  demo: false,
  title: "Zero to Agent: Ciudad de Guatemala",
  payload: {
    eyebrow: "ZERO TO AGENT",
    headline: "Zero to Agent: Ciudad de Guatemala",
    date: "Sábado 2 de mayo, 2026",
    location: "Ciudad de Guatemala",
    audience:
      "Diseño, marketing, comunicación, devs, estudiantes y equipos mixtos. No hace falta ser senior.",
    description:
      "Semana global de build (24 abr - 3 may) con v0 y Vercel. Hub local con Ai /abs y The502Project: equipos mixtos y un primer borrador de agente. Laptop cargada.",
    cta: "Registro en Luma →",
    partner: "v0",
  },
}
