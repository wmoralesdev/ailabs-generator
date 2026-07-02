import type { CatalogEntry, CatalogGroup, LoadedPost } from "@/lib/design/types"

export const designCatalogGroups: Array<CatalogGroup> = [
  {
    id: "community",
    label: "Community",
    entries: [
      {
        id: "week-in-2026-w22",
        title: "Esta semana · 25–31 mayo",
        groupId: "community",
        badge: "week-in",
        source: "tsx",
        outputMode: "single",
        defaultFormatIds: ["ig-post", "linkedin-post", "x-post"],
        searchTokens: [
          "Semana 22",
          "SG Conference",
          "Codex",
          "Codex Cowork",
          "Codex Meetup",
          "week in",
        ],
        load: (): Promise<LoadedPost> =>
          import("@/designs/groups/community/week-in-2026-w22").then((mod) => ({
            source: "tsx",
            design: mod.weekIn2026W22,
          })),
      },
      {
        id: "modo-fundador",
        title: "Modo Fundador",
        groupId: "community",
        badge: "workshop",
        source: "tsx",
        outputMode: "single",
        defaultFormatIds: ["ig-post", "linkedin-post", "x-post"],
        searchTokens: [
          "Modo Fundador",
          "Claude",
          "taller",
          "workshop",
          "fundadores",
          "Co-work",
          "MCP",
          "Skills",
          "prompting",
          "25 jul",
        ],
        load: (): Promise<LoadedPost> =>
          import("@/designs/groups/community/modo-fundador").then((mod) => ({
            source: "tsx",
            design: mod.modoFundador,
          })),
      },
    ],
  },
  {
    id: "legacy",
    label: "Legacy",
    entries: [
      {
        id: "cover-comunidad-sv",
        title: "Comunidad regional",
        groupId: "legacy",
        badge: "cover",
        source: "legacy",
        demo: true,
        legacySubgroup: "Demo",
        legacyKind: "cover",
        load: () =>
          import("@/content/groups/demo/cover").then((m) => ({
            source: "legacy" as const,
            post: m.coverPost,
          })),
      },
      {
        id: "carousel-ship-con-ia",
        title: "Ship con IA",
        groupId: "legacy",
        badge: "carousel",
        source: "legacy",
        demo: true,
        legacySubgroup: "Demo",
        legacyKind: "carousel",
        legacyMultiSlide: true,
        load: () =>
          import("@/content/groups/demo/carousel").then((m) => ({
            source: "legacy" as const,
            post: m.carouselPost,
          })),
      },
      {
        id: "invite-cursor-lab-uca",
        title: "Cursor Lab (UCA)",
        groupId: "legacy",
        badge: "invite",
        source: "legacy",
        demo: true,
        legacySubgroup: "Demo",
        legacyKind: "invite",
        load: () =>
          import("@/content/groups/demo/invite").then((m) => ({
            source: "legacy" as const,
            post: m.invitePost,
          })),
      },
      {
        id: "carousel-stack-produccion",
        title: "Stack en producción",
        groupId: "legacy",
        badge: "carousel",
        source: "legacy",
        demo: true,
        legacySubgroup: "Demo",
        legacyKind: "carousel",
        legacyMultiSlide: true,
        load: () =>
          import("@/content/groups/demo/stack-carousel").then((m) => ({
            source: "legacy" as const,
            post: m.stackCarouselPost,
          })),
      },
      {
        id: "mini-tutorial-chat-route",
        title: "API de chat mínima",
        groupId: "legacy",
        badge: "tutorial",
        source: "legacy",
        demo: true,
        legacySubgroup: "Demo",
        legacyKind: "miniTutorial",
        load: () =>
          import("@/content/groups/demo/mini-tutorial").then((m) => ({
            source: "legacy" as const,
            post: m.miniTutorialPost,
          })),
      },
      {
        id: "command-pnpm-audit-fix",
        title: "Auditar dependencias",
        groupId: "legacy",
        badge: "command",
        source: "legacy",
        demo: true,
        legacySubgroup: "Demo",
        legacyKind: "commandCard",
        load: () =>
          import("@/content/groups/demo/command-card").then((m) => ({
            source: "legacy" as const,
            post: m.commandCardPost,
          })),
      },
      {
        id: "checklist-merge-day",
        title: "Antes de mergear",
        groupId: "legacy",
        badge: "checklist",
        source: "legacy",
        demo: true,
        legacySubgroup: "Demo",
        legacyKind: "checklist",
        load: () =>
          import("@/content/groups/demo/checklist").then((m) => ({
            source: "legacy" as const,
            post: m.checklistPost,
          })),
      },
      {
        id: "thread-revision-humana",
        title: "Hilo: revisión humana",
        groupId: "legacy",
        badge: "thread",
        source: "legacy",
        demo: true,
        legacySubgroup: "Demo",
        legacyKind: "threadCover",
        load: () =>
          import("@/content/groups/demo/thread-cover").then((m) => ({
            source: "legacy" as const,
            post: m.threadCoverPost,
          })),
      },
      {
        id: "spoiler-buildathon-julio",
        title: "Anuncio próximo",
        groupId: "legacy",
        badge: "spoiler",
        source: "legacy",
        demo: true,
        legacySubgroup: "Demo",
        legacyKind: "spoiler",
        load: () =>
          import("@/content/groups/demo/spoiler").then((m) => ({
            source: "legacy" as const,
            post: m.spoilerPost,
          })),
      },
      {
        id: "invite-2026-04-14-cursor-lab-uca",
        title: "Cursor Lab (UCA)",
        groupId: "legacy",
        badge: "invite",
        source: "legacy",
        legacySubgroup: "Apr 2026",
        legacyKind: "invite",
        load: () =>
          import("@/content/groups/apr-2026/cursor-lab-uca-invite").then((m) => ({
            source: "legacy" as const,
            post: m.cursorLabUcaInvitePost,
          })),
      },
      {
        id: "invite-2026-04-25-zero-to-agent-san-salvador",
        title: "Zero to Agent: San Salvador",
        groupId: "legacy",
        badge: "invite",
        source: "legacy",
        legacySubgroup: "Apr 2026",
        legacyKind: "invite",
        load: () =>
          import("@/content/groups/apr-2026/zero-to-agent-san-salvador-invite").then((m) => ({
            source: "legacy" as const,
            post: m.zeroToAgentSanSalvadorInvitePost,
          })),
      },
      {
        id: "invite-zero-to-agent-ciudad-de-guatemala",
        title: "Zero to Agent: Ciudad de Guatemala",
        groupId: "legacy",
        badge: "invite",
        source: "legacy",
        legacySubgroup: "Apr 2026",
        legacyKind: "invite",
        load: () =>
          import("@/content/groups/apr-2026/zero-to-agent-guatemala-invite").then((m) => ({
            source: "legacy" as const,
            post: m.zeroToAgentGuatemalaInvitePost,
          })),
      },
    ],
  },
]

export function findCatalogEntryById(id: string): CatalogEntry | undefined {
  for (const group of designCatalogGroups) {
    const entry = group.entries.find((e) => e.id === id)
    if (entry) return entry
  }
  return undefined
}

export function allCatalogEntryMeta() {
  return designCatalogGroups.flatMap((g) => g.entries)
}
