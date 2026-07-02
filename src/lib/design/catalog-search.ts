import type { CatalogGroup } from "@/lib/design/types"

function matchesEntryQuery(
  entry: CatalogGroup["entries"][number],
  query: string,
): boolean {
  const q = query.trim().toLowerCase()
  if (q.length === 0) return true
  if (entry.id.toLowerCase().includes(q)) return true
  if (entry.title.toLowerCase().includes(q)) return true
  if (entry.badge.toLowerCase().includes(q)) return true
  if (entry.legacySubgroup?.toLowerCase().includes(q)) return true
  if (entry.legacyKind?.toLowerCase().includes(q)) return true
  for (const token of entry.searchTokens ?? []) {
    if (token.toLowerCase().includes(q)) return true
  }
  return false
}

export function filterCatalogGroups(
  groups: Array<CatalogGroup>,
  query: string,
): Array<CatalogGroup> {
  const q = query.trim()
  if (q.length === 0) return groups
  return groups
    .map((g) => ({
      ...g,
      entries: g.entries.filter((e) => matchesEntryQuery(e, q)),
    }))
    .filter((g) => g.entries.length > 0)
}
