import { Composition } from "remotion"
import { GeneratorComposition } from "./compositions/generator-composition"
import type { GeneratorCompositionProps } from "./compositions/generator-composition"
import { computeChoreographyCycleFrames } from "@/lib/generator/gsap-choreography/choreography-duration"
import { REMOTION_FPS } from "@/lib/generator/remotion-export-loop"

const defaultGeneratorPost = {
  id: "generator-preview",
  kind: "cover" as const,
  templateId: "cover-default" as const,
  demo: true,
  title: "Generator preview",
  payload: {
    headline: "El código que nadie revisa es deuda que todos pagan",
    subhead: "Revisá antes de mergear. Tu yo del futuro te lo agradece.",
  },
} satisfies GeneratorCompositionProps["post"]

export function RemotionRoot() {
  return (
    <>
      <Composition
        id="Generator"
        component={GeneratorComposition}
        durationInFrames={computeChoreographyCycleFrames(defaultGeneratorPost)}
        fps={REMOTION_FPS}
        width={1080}
        height={1080}
        defaultProps={{
          post: defaultGeneratorPost,
          formatId: "ig-post",
          width: 1080,
          height: 1080,
          surfaceTheme: "dark",
        } satisfies GeneratorCompositionProps}
        calculateMetadata={({ props }) => ({
          width: props.width,
          height: props.height,
          durationInFrames: computeChoreographyCycleFrames(props.post),
        })}
      />
    </>
  )
}
