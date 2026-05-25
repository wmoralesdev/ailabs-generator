import { carouselPost } from "./carousel"
import { checklistPost } from "./checklist"
import { commandCardPost } from "./command-card"
import { coverPost } from "./cover"
import { stackCarouselPost } from "./stack-carousel"
import { invitePost } from "./invite"
import { miniTutorialPost } from "./mini-tutorial"
import { spoilerPost } from "./spoiler"
import { threadCoverPost } from "./thread-cover"
import type { ContentGroup } from "../../types"

export const demoGroup: ContentGroup = {
  id: "demo",
  label: "Demo",
  posts: [
    coverPost,
    carouselPost,
    invitePost,
    stackCarouselPost,
    miniTutorialPost,
    commandCardPost,
    checklistPost,
    threadCoverPost,
    spoilerPost,
  ],
}
