import type { GeneratorPost } from "@/lib/generator/types"

/** Copy aligned with ailabs-events/2026-04-14-cursor-lab-uca/luma.md */
export const cursorLabUcaInvitePost: GeneratorPost = {
  id: "invite-2026-04-14-cursor-lab-uca",
  kind: "invite",
  templateId: "invite-default",
  demo: false,
  title: "Cursor Lab (UCA)",
  payload: {
    eyebrow: "LAB · MOBILE + IA",
    headline: "Cursor Lab (UCA)",
    date: "14 de abril, 2026",
    time: "14:00–17:00",
    location: "Universidad Centroamericana José Simeón Cañas (UCA)",
    audience:
      "Estudiantes de ingeniería, diseño y afines.",
    description:
      "Tarde práctica para pasar de idea a pantallas en mobile con IA: prompts, iteración y un prototipo que podés mostrar.",
    cta: "Reserva tu lugar →",
    hosts: [
      {
        name: "Walter Morales",
        imageUrl: "/images/walter-morales.webp",
        subtitle: "Ai /abs Founder",
      },
      {
        name: "Daniela Huezo",
        imageUrl: "/images/daniela.JPG",
        subtitle: "Ai /abs Co-Founder",
      },
    ],
    partner: "cursor",
  },
}
