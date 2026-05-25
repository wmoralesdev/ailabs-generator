import { useCallback, useEffect, useMemo, useState } from "react"

import { formatIdsToSortedArray, useGeneratorUrlState } from "./generator-url-state"
import { GeneratorSidebar } from "./generator-sidebar"
import { PreviewCanvas } from "./preview-canvas"
import type { OutputFormatId } from "@/lib/generator/formats"
import type { GeneratorPost } from "@/lib/generator/types"
import { allPosts, contentGroups, filterContentGroups, getPostById } from "@/content"
import {
  getDefaultFormatIdsForPost,
  pruneFormatSelectionToAllowed,
} from "@/lib/generator/formats"

function sortIds(ids: Array<OutputFormatId>): Array<OutputFormatId> {
  return [...ids].sort()
}

function sameFormatSelection(a: Array<OutputFormatId>, b: Array<OutputFormatId>): boolean {
  if (a.length !== b.length) return false
  const as = sortIds(a)
  const bs = sortIds(b)
  return as.every((v, i) => v === bs[i])
}

export function GeneratorWorkspace() {
  const {
    postParam,
    contentSearch,
    formatsRaw,
    setQuery,
    setSelectedPostId,
    setContentSearch,
    onChangeFormatIds,
  } = useGeneratorUrlState()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const displayGroups = useMemo(() => {
    const q = contentSearch.trim()
    if (q.length === 0) return contentGroups
    return filterContentGroups(contentGroups, q)
  }, [contentSearch])

  const flatFiltered = useMemo(() => displayGroups.flatMap((g) => g.posts), [displayGroups])

  const selectedPostId = postParam

  const post: GeneratorPost | undefined = useMemo(() => {
    const q = contentSearch.trim()
    if (q.length === 0) {
      return getPostById(selectedPostId) ?? allPosts[0]
    }
    if (flatFiltered.length === 0) return undefined
    return flatFiltered.find((p) => p.id === selectedPostId) ?? flatFiltered[0]
  }, [contentSearch, flatFiltered, selectedPostId])

  const selectedFormatIds = useMemo(() => {
    if (!post) return new Set<OutputFormatId>()
    const base =
      formatsRaw.length > 0
        ? new Set(formatsRaw)
        : new Set(getDefaultFormatIdsForPost(post))
    return pruneFormatSelectionToAllowed(base, post)
  }, [post, formatsRaw])

  useEffect(() => {
    if (!post) return
    const current = new Set<OutputFormatId>(
      formatsRaw.length > 0 ? formatsRaw : getDefaultFormatIdsForPost(post),
    )
    const next = pruneFormatSelectionToAllowed(current, post)
    const nextArr = formatIdsToSortedArray(next)
    const prevEffective =
      formatsRaw.length > 0 ? formatsRaw : getDefaultFormatIdsForPost(post)
    if (sameFormatSelection(sortIds(nextArr), sortIds(prevEffective))) {
      return
    }
    void setQuery({ formats: nextArr })
  }, [post, formatsRaw, setQuery])

  useEffect(() => {
    if (flatFiltered.length === 0) return
    if (!flatFiltered.some((p) => p.id === selectedPostId)) {
      void setQuery({ post: flatFiltered[0].id })
    }
  }, [flatFiltered, selectedPostId, setQuery])

  const resetFilters = useCallback(() => {
    if (!post) return
    void setQuery({
      q: "",
      formats: getDefaultFormatIdsForPost(post),
    })
  }, [post, setQuery])

  const filtersAtDefault = useMemo(() => {
    if (!post) return true
    const qEmpty = contentSearch.trim() === ""
    const defaults = getDefaultFormatIdsForPost(post)
    const current = formatIdsToSortedArray(selectedFormatIds)
    return qEmpty && sameFormatSelection(current, defaults)
  }, [post, selectedFormatIds, contentSearch])

  if (allPosts.length === 0) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-background px-6">
        <p className="text-muted-foreground">No hay contenido en `src/content/groups`.</p>
      </div>
    )
  }

  return (
    <div className="flex h-svh min-h-0 w-full flex-col overflow-hidden bg-background lg:flex-row">
      <GeneratorSidebar
        contentGroups={displayGroups}
        contentSearch={contentSearch}
        onContentSearchChange={setContentSearch}
        selectedPostId={selectedPostId}
        onSelectPostId={setSelectedPostId}
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed((c) => !c)}
      />
      <main className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto px-4 py-8 md:px-8">
        <div className="mx-auto max-w-6xl">
          {!post ? (
            <div className="flex min-h-[40vh] flex-col items-center justify-center gap-2 rounded-lg border border-border border-dashed p-8 text-center">
              <p className="font-medium text-foreground">Sin resultados</p>
              <p className="max-w-sm text-muted-foreground text-sm">
                Probá otra búsqueda o borrá el filtro para ver todo el contenido.
              </p>
            </div>
          ) : (
            <PreviewCanvas
              post={post}
              selectedFormatIds={selectedFormatIds}
              onChangeFormatIds={onChangeFormatIds}
              onResetFilters={resetFilters}
              filtersResetDisabled={filtersAtDefault}
            />
          )}
        </div>
      </main>
    </div>
  )
}
