import { useCallback } from "react"

import {
  parseAsArrayOf,
  parseAsString,
  parseAsStringLiteral,
  throttle,
  useQueryStates,
} from "nuqs"

import type { OutputFormatId } from "@/lib/generator/formats"
import { OUTPUT_FORMATS } from "@/lib/generator/formats"

const FORMAT_IDS = OUTPUT_FORMATS.map((f) => f.id) as ReadonlyArray<OutputFormatId>

const formatItemParser = parseAsStringLiteral([...FORMAT_IDS])

export const generatorQueryParsers = {
  post: parseAsString.withDefault("").withOptions({ history: "push" }),
  q: parseAsString.withDefault("").withOptions({
    history: "replace",
    limitUrlUpdates: throttle(300),
  }),
  formats: parseAsArrayOf(formatItemParser, ",")
    .withDefault([])
    .withOptions({ history: "push" }),
}

export function formatIdsToSortedArray(ids: ReadonlySet<OutputFormatId>): Array<OutputFormatId> {
  return OUTPUT_FORMATS.filter((f) => ids.has(f.id)).map((f) => f.id)
}

export function useGeneratorUrlState() {
  const [state, setQuery] = useQueryStates(generatorQueryParsers)

  const setSelectedPostId = useCallback(
    (id: string) => {
      void setQuery({ post: id })
    },
    [setQuery],
  )

  const setContentSearch = useCallback(
    (value: string) => {
      void setQuery({ q: value })
    },
    [setQuery],
  )

  const onChangeFormatIds = useCallback(
    (next: Set<OutputFormatId>) => {
      void setQuery({ formats: formatIdsToSortedArray(next) })
    },
    [setQuery],
  )

  return {
    postParam: state.post,
    contentSearch: state.q,
    formatsRaw: state.formats,
    setQuery,
    setSelectedPostId,
    setContentSearch,
    onChangeFormatIds,
  }
}
