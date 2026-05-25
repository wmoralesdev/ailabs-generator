import { z } from "zod"

/**
 * Runtime validation for authored `GeneratorPost` objects.
 * Keep in sync with `types.ts`; carousel posts require at least 3 content slides.
 */

const editorialChromeSchema = z
  .object({
    background: z.string().optional(),
    frame: z.boolean().optional(),
    topDecoration: z.string().optional(),
    ornament: z.boolean().optional(),
  })
  .passthrough()

const contentSlideSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    body: z.string().optional(),
    imageUrl: z.string().optional(),
    layoutVariant: z.string().optional(),
    eyebrow: z.string().optional(),
    kicker: z.string().optional(),
    quote: z.string().optional(),
    quoteAttribution: z.string().optional(),
    comparisonItems: z.array(z.record(z.string(), z.unknown())).optional(),
    graphItems: z.array(z.record(z.string(), z.unknown())).optional(),
    callouts: z.array(z.string()).optional(),
    failureItems: z.array(z.record(z.string(), z.unknown())).optional(),
    statBar: z.record(z.string(), z.unknown()).optional(),
    chrome: editorialChromeSchema.optional(),
  })
  .passthrough()

const coverPayloadSchema = z
  .object({
    headline: z.string(),
    subhead: z.string().optional(),
    cta: z.string().optional(),
    imageUrl: z.string().optional(),
    layoutVariant: z.string().optional(),
    eyebrow: z.string().optional(),
    chrome: editorialChromeSchema.optional(),
  })
  .passthrough()

const carouselPayloadSchema = z
  .object({
    headline: z.string(),
    intro: z.string().optional(),
    slides: z.array(contentSlideSchema).min(3, "Carousel must have at least 3 content slides"),
    cta: z.string().optional(),
    imageUrl: z.string().optional(),
    layoutVariant: z.string().optional(),
    chrome: editorialChromeSchema.optional(),
  })
  .passthrough()

/** Invite card body: keep short so IG / carousel frames stay readable. */
const INVITE_DESCRIPTION_MAX = 280

const inviteHostSchema = z.object({
  name: z.string().min(1),
  imageUrl: z.string().min(1),
  subtitle: z.string().optional(),
})

const invitePayloadSchema = z
  .object({
    headline: z.string(),
    eyebrow: z.string().optional(),
    date: z.string().min(1),
    time: z.string().optional(),
    location: z.string().min(1),
    audience: z.string().optional(),
    description: z
      .string()
      .max(
        INVITE_DESCRIPTION_MAX,
        `Invite description must be at most ${INVITE_DESCRIPTION_MAX} characters`,
      )
      .optional(),
    cta: z.string().optional(),
    hosts: z.array(inviteHostSchema).max(3).optional(),
    imageUrl: z.string().optional(),
    mediaKind: z.enum(["photo", "logo"]).optional(),
    slides: z.array(contentSlideSchema).optional(),
    layoutVariant: z.string().optional(),
    partner: z.enum(["cursor", "v0"]).nullable().optional(),
    chrome: editorialChromeSchema.optional(),
  })
  .passthrough()

const infographicItemSchema = z.object({
  label: z.string(),
  value: z.string(),
})

const infographicPayloadSchema = z
  .object({
    headline: z.string(),
    body: z.string().optional(),
    items: z.array(infographicItemSchema).min(1),
    slides: z.array(contentSlideSchema).optional(),
    layoutVariant: z.string().optional(),
    graphItems: z.array(z.record(z.string(), z.unknown())).optional(),
    chrome: editorialChromeSchema.optional(),
  })
  .passthrough()

const miniTutorialStepSchema = z.object({
  step: z.number(),
  title: z.string(),
  body: z.string().optional(),
})

const miniTutorialPayloadSchema = z
  .object({
    headline: z.string(),
    steps: z.array(miniTutorialStepSchema).min(1),
    slides: z.array(contentSlideSchema).optional(),
    chrome: editorialChromeSchema.optional(),
  })
  .passthrough()

const commandCardPayloadSchema = z
  .object({
    command: z.string().min(1),
    label: z.string().optional(),
    description: z.string().min(1),
    tip: z.string().optional(),
    warning: z.string().optional(),
    chrome: editorialChromeSchema.optional(),
  })
  .passthrough()

const checklistPayloadSchema = z
  .object({
    headline: z.string(),
    items: z
      .array(
        z.object({
          text: z.string(),
          checked: z.boolean(),
        }),
      )
      .min(1),
    layoutVariant: z.string().optional(),
    chrome: editorialChromeSchema.optional(),
  })
  .passthrough()

const threadCoverPayloadSchema = z
  .object({
    headline: z.string(),
    subhead: z.string().optional(),
    threadLabel: z.string().optional(),
    cta: z.string().optional(),
    layoutVariant: z.string().optional(),
    chrome: editorialChromeSchema.optional(),
  })
  .passthrough()

const spoilerPayloadSchema = z
  .object({
    teaser: z.string().min(1),
    spoilerText: z.string().min(1),
    hint: z.string().optional(),
    revealDate: z.string().optional(),
    partner: z.string().nullable().optional(),
    layoutVariant: z.string().optional(),
    chrome: editorialChromeSchema.optional(),
  })
  .passthrough()

const templateIdSchema = z.string()

const locationTagField = { locationTag: z.string().optional() } as const

export const generatorPostSchema = z.discriminatedUnion("kind", [
  z.object({
    id: z.string(),
    kind: z.literal("cover"),
    templateId: templateIdSchema,
    demo: z.boolean(),
    title: z.string(),
    ...locationTagField,
    payload: coverPayloadSchema,
  }),
  z.object({
    id: z.string(),
    kind: z.literal("carousel"),
    templateId: templateIdSchema,
    demo: z.boolean(),
    title: z.string(),
    ...locationTagField,
    payload: carouselPayloadSchema,
  }),
  z.object({
    id: z.string(),
    kind: z.literal("invite"),
    templateId: templateIdSchema,
    demo: z.boolean(),
    title: z.string(),
    ...locationTagField,
    payload: invitePayloadSchema,
  }),
  z.object({
    id: z.string(),
    kind: z.literal("infographic"),
    templateId: templateIdSchema,
    demo: z.boolean(),
    title: z.string(),
    ...locationTagField,
    payload: infographicPayloadSchema,
  }),
  z.object({
    id: z.string(),
    kind: z.literal("miniTutorial"),
    templateId: templateIdSchema,
    demo: z.boolean(),
    title: z.string(),
    ...locationTagField,
    payload: miniTutorialPayloadSchema,
  }),
  z.object({
    id: z.string(),
    kind: z.literal("commandCard"),
    templateId: templateIdSchema,
    demo: z.boolean(),
    title: z.string(),
    ...locationTagField,
    payload: commandCardPayloadSchema,
  }),
  z.object({
    id: z.string(),
    kind: z.literal("checklist"),
    templateId: templateIdSchema,
    demo: z.boolean(),
    title: z.string(),
    ...locationTagField,
    payload: checklistPayloadSchema,
  }),
  z.object({
    id: z.string(),
    kind: z.literal("threadCover"),
    templateId: templateIdSchema,
    demo: z.boolean(),
    title: z.string(),
    ...locationTagField,
    payload: threadCoverPayloadSchema,
  }),
  z.object({
    id: z.string(),
    kind: z.literal("spoiler"),
    templateId: templateIdSchema,
    demo: z.boolean(),
    title: z.string(),
    ...locationTagField,
    payload: spoilerPayloadSchema,
  }),
])

export type ParsedGeneratorPost = z.infer<typeof generatorPostSchema>

export function parseGeneratorPost(data: unknown): ParsedGeneratorPost {
  return generatorPostSchema.parse(data)
}

export function safeParseGeneratorPost(data: unknown) {
  return generatorPostSchema.safeParse(data)
}
