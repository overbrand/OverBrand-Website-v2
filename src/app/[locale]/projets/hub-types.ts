// Shared between the server page and the client hub. Kept out of the
// 'use client' module: a runtime value exported from a client file becomes a
// client reference on the server, not the actual array.

/** Order matches `projectsHub.filters` in messages/*.json. */
export const FILTER_KEYS = [
  'all',
  'marketplace',
  'solutions',
  'edtech',
  'association',
  'ngo',
  'mobile',
  'rebuild',
] as const

export type FilterKey = (typeof FILTER_KEYS)[number]

export type HubItem = {
  id: string
  title: string
  category: string | null
  year: string | null
  client: string | null
  image: string | null
  imagePosition: string
  gradient: string
  isSolution: boolean
  filters: FilterKey[]
}
