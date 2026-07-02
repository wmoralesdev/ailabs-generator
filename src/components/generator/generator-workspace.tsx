import { useCallback, useEffect, useMemo, useState } from "react"

import { formatIdsToSortedArray, useGeneratorUrlState } from "./generator-url-state"
import { GeneratorSidebar } from "./generator-sidebar"
import { PreviewCanvas } from "./preview-canvas"
import type { OutputFormatId } from "@/lib/generator/formats"
import type { CatalogEntryMeta } from "@/lib/design/types"
import {
  getDefaultFormatIdsForCatalogEntry,
  pruneFormatSelectionForCatalogEntry,
} from "@/lib/design/catalog-formats"
import { filterCatalogGroups } from "@/lib/design/catalog-search"
import { findCatalogEntryById } from "@/lib/design/design-catalog.manifest"
import {
  designCatalogGroups,
  getDefaultCatalogPostId,
} from "@/lib/design/load-post"
import { useLoadedPost } from "@/lib/design/use-loaded-post"

function sortIds(ids: Array<OutputFormatId>): Array<OutputFormatId> {
  return [...ids].sort()
}

function sameFormatSelection(a: Array<OutputFormatId>, b: Array<OutputFormatId>): boolean {
  if (a.length !== b.length) return false
  const as = sortIds(a)
  const bs = sortIds(b)
  return as.every((v, i) => v === bs[i])
}

function resolveCatalogMeta(
  selectedPostId: string,
  flatFiltered: Array<CatalogEntryMeta>,
): CatalogEntryMeta | undefined {
  return findCatalogEntryById(selectedPostId) ?? flatFiltered[0]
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
    if (q.length === 0) return designCatalogGroups
    return filterCatalogGroups(designCatalogGroups, q)
  }, [contentSearch])

  const flatFiltered = useMemo(
    () => displayGroups.flatMap((g) => g.entries),
    [displayGroups],
  )

  const selectedPostId = postParam || getDefaultCatalogPostId()
  const catalogMeta = useMemo(
    () => resolveCatalogMeta(selectedPostId, flatFiltered),
    [selectedPostId, flatFiltered],
  )

  const loadedState = useLoadedPost(catalogMeta?.id)

  const selectedFormatIds = useMemo(() => {
    if (flatFiltered.length === 0 || !catalogMeta) return new Set<OutputFormatId>()
    const loaded = loadedState.status === "ready" ? loadedState.loaded : null
    const base =
      formatsRaw.length > 0
        ? new Set(formatsRaw)
        : new Set(getDefaultFormatIdsForCatalogEntry(catalogMeta, loaded))
    return pruneFormatSelectionForCatalogEntry(base, catalogMeta, loaded)
  }, [catalogMeta, flatFiltered.length, formatsRaw, loadedState])

  useEffect(() => {
    if (flatFiltered.length === 0 || !catalogMeta) return
    const loaded = loadedState.status === "ready" ? loadedState.loaded : null
    const current = new Set<OutputFormatId>(
      formatsRaw.length > 0 ? formatsRaw : getDefaultFormatIdsForCatalogEntry(catalogMeta, loaded),
    )
    const next = pruneFormatSelectionForCatalogEntry(current, catalogMeta, loaded)
    const nextArr = formatIdsToSortedArray(next)
    const prevEffective =
      formatsRaw.length > 0 ? formatsRaw : getDefaultFormatIdsForCatalogEntry(catalogMeta, loaded)
    if (sameFormatSelection(sortIds(nextArr), sortIds(prevEffective))) {
      return
    }
    void setQuery({ formats: nextArr })
  }, [catalogMeta, flatFiltered.length, formatsRaw, loadedState, setQuery])

  useEffect(() => {
    if (flatFiltered.length === 0) return
    if (!flatFiltered.some((e) => e.id === selectedPostId)) {
      void setQuery({ post: flatFiltered[0].id })
    }
  }, [flatFiltered, selectedPostId, setQuery])

  const resetFilters = useCallback(() => {
    if (flatFiltered.length === 0 || !catalogMeta) return
    const loaded = loadedState.status === "ready" ? loadedState.loaded : null
    void setQuery({
      q: "",
      formats: getDefaultFormatIdsForCatalogEntry(catalogMeta, loaded),
    })
  }, [catalogMeta, flatFiltered.length, loadedState, setQuery])

  const filtersAtDefault = useMemo(() => {
    if (flatFiltered.length === 0 || !catalogMeta) return true
    const loaded = loadedState.status === "ready" ? loadedState.loaded : null
    const qEmpty = contentSearch.trim() === ""
    const defaults = getDefaultFormatIdsForCatalogEntry(catalogMeta, loaded)
    const current = formatIdsToSortedArray(selectedFormatIds)
    return qEmpty && sameFormatSelection(current, defaults)
  }, [catalogMeta, flatFiltered.length, selectedFormatIds, contentSearch, loadedState])

  const totalEntries = designCatalogGroups.flatMap((g) => g.entries).length

  if (totalEntries === 0) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-background px-6">
        <p className="text-muted-foreground">No hay diseños en el catálogo.</p>
      </div>
    )
  }

  const showEmptySearch = flatFiltered.length === 0

  return (
    <div className="flex h-svh min-h-0 w-full flex-col overflow-hidden bg-background lg:flex-row">
      <GeneratorSidebar
        catalogGroups={displayGroups}
        contentSearch={contentSearch}
        onContentSearchChange={setContentSearch}
        selectedPostId={selectedPostId}
        onSelectPostId={setSelectedPostId}
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed((c) => !c)}
      />
      <main className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto px-4 py-8 md:px-8">
        <div className="mx-auto max-w-6xl">
          {showEmptySearch || !catalogMeta ? (
            <div className="flex min-h-[40vh] flex-col items-center justify-center gap-2 rounded-lg border border-border border-dashed p-8 text-center">
              <p className="font-medium text-foreground">Sin resultados</p>
              <p className="max-w-sm text-muted-foreground text-sm">
                Probá otra búsqueda o borrá el filtro para ver todo el contenido.
              </p>
            </div>
          ) : (
            <PreviewCanvas
              catalogMeta={catalogMeta}
              loadedState={loadedState}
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
