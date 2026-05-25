import { cursorLabUcaInvitePost } from "./cursor-lab-uca-invite"
import { zeroToAgentGuatemalaInvitePost } from "./zero-to-agent-guatemala-invite"
import { zeroToAgentSanSalvadorInvitePost } from "./zero-to-agent-san-salvador-invite"
import type { ContentGroup } from "../../types"

export const apr2026Group: ContentGroup = {
  id: "apr-2026",
  label: "Apr 2026",
  posts: [
    cursorLabUcaInvitePost,
    zeroToAgentSanSalvadorInvitePost,
    zeroToAgentGuatemalaInvitePost,
  ],
}
