
import { coverCycleSeconds } from "./cover-choreography"
import { inviteCycleSeconds } from "./invite-choreography"
import {
  getCarouselCoverElementCount,
  getCarouselSlideElementCount,
  getChecklistSequentialElementCount,
  getCommandCardSequentialElementCount,
  getCoverPresence,
  getInfographicSequentialElementCount,
  getInvitePresence,
  getMiniTutorialSequentialElementCount,
  getSpoilerSequentialElementCount,
  getThreadCoverSequentialElementCount,
} from "./choreography-presence"
import { sequentialCycleSeconds } from "./sequential-choreography"
import type { GeneratorPost } from "@/lib/generator/types"
import { REMOTION_FPS } from "@/lib/generator/remotion-export-loop"
import { getContentSlidesForPost } from "@/lib/generator/content-slides"

/**
 * One full GSAP choreography cycle in seconds (timeline duration + repeat delay),
 * for the given post. When multiple slides exist, uses the **maximum** cycle length.
 */
export function computeChoreographyCycleSeconds(post: GeneratorPost): number {
  switch (post.kind) {
    case "cover":
      return coverCycleSeconds(getCoverPresence(post, null))
    case "invite": {
      const slides = getContentSlidesForPost(post)
      const presences = [
        getInvitePresence(post, null),
        ...slides.map((s) => getInvitePresence(post, s)),
      ]
      return Math.max(...presences.map((p) => inviteCycleSeconds(p)))
    }
    case "carousel": {
      const counts = [
        getCarouselCoverElementCount(post),
        ...post.payload.slides.map((s) => getCarouselSlideElementCount(post, s)),
      ]
      return Math.max(...counts.map((c) => sequentialCycleSeconds(c)))
    }
    case "infographic": {
      const slides = getContentSlidesForPost(post)
      const n = getInfographicSequentialElementCount()
      const seq = sequentialCycleSeconds(n)
      if (slides.length === 0) return seq
      return Math.max(seq, ...slides.map(() => sequentialCycleSeconds(n)))
    }
    case "miniTutorial": {
      const slides = getContentSlidesForPost(post)
      const main = sequentialCycleSeconds(getMiniTutorialSequentialElementCount(post, null))
      if (slides.length === 0) return main
      return Math.max(
        main,
        ...slides.map((s) =>
          sequentialCycleSeconds(getMiniTutorialSequentialElementCount(post, s)),
        ),
      )
    }
    case "commandCard":
      return sequentialCycleSeconds(getCommandCardSequentialElementCount(post))
    case "checklist":
      return sequentialCycleSeconds(getChecklistSequentialElementCount())
    case "threadCover":
      return sequentialCycleSeconds(getThreadCoverSequentialElementCount(post))
    case "spoiler":
      return sequentialCycleSeconds(getSpoilerSequentialElementCount(post))
  }
}

export function computeChoreographyCycleFrames(post: GeneratorPost): number {
  const seconds = computeChoreographyCycleSeconds(post)
  return Math.max(1, Math.ceil(seconds * REMOTION_FPS))
}
