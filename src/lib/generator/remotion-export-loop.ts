/** Wall-clock loop length and frame count must match `Composition` + `calculateMetadata`. */

/** Output framerate for Remotion renders (smoother motion than 30fps for the same loop length). */
export const REMOTION_FPS = 60

/** One full loop duration in seconds. */
export const EXPORT_LOOP_SECONDS = 3

export const EXPORT_LOOP_FRAMES = REMOTION_FPS * EXPORT_LOOP_SECONDS

export const GRID_CELL_PX = 40

export const CONTENT_FLOAT_PX = 3

/** Keep the grid in continuous ambient motion, but return close to the start pose by loop end so the reset is not perceptible. */
export const GRID_DRIFT_X_AMPLITUDE_PX = 10

/** Slightly smaller vertical travel so the bottom grid feels steady, not swimmy. */
export const GRID_DRIFT_Y_AMPLITUDE_PX = 6

export const TOP_BAR_OPACITY_MIN = 0.88

export const TOP_BAR_OPACITY_MAX = 1

/** @param loopFrames One full choreography loop in frames (defaults to legacy 3s @ REMOTION_FPS). */
export function ambientPhase(motionFrame: number, loopFrames: number = EXPORT_LOOP_FRAMES): number {
  return (2 * Math.PI * motionFrame) / loopFrames
}

export function gridOffsets(
  motionFrame: number,
  loopFrames: number = EXPORT_LOOP_FRAMES,
): { offsetX: number; offsetY: number } {
  const θ = ambientPhase(motionFrame, loopFrames)
  const loopT = 0.5 + 0.5 * Math.sin(θ - Math.PI / 2)
  const orbitT = 0.5 + 0.5 * Math.sin(θ + Math.PI / 4)
  return {
    offsetX: GRID_DRIFT_X_AMPLITUDE_PX * loopT,
    offsetY: GRID_DRIFT_Y_AMPLITUDE_PX * orbitT,
  }
}

export function contentFloatY(motionFrame: number, loopFrames: number = EXPORT_LOOP_FRAMES): number {
  return CONTENT_FLOAT_PX * Math.sin(ambientPhase(motionFrame, loopFrames))
}

export function topBarOpacity(motionFrame: number, loopFrames: number = EXPORT_LOOP_FRAMES): number {
  const θ = ambientPhase(motionFrame, loopFrames)
  const t = 0.5 + 0.5 * Math.sin(θ + Math.PI / 2)
  return TOP_BAR_OPACITY_MIN + (TOP_BAR_OPACITY_MAX - TOP_BAR_OPACITY_MIN) * t
}
