import { createFileRoute } from "@tanstack/react-router"

import { GeneratorWorkspace } from "@/components/generator/generator-workspace"

export const Route = createFileRoute("/")({ component: App })

function App() {
  return <GeneratorWorkspace />
}
