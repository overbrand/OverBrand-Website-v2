import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Titles/descriptions are translated: `services.items.<id>.title` / `.description`
export const SERVICES = [
  { id: 'website', icon: 'Globe', color: 'from-blue-500 to-cyan-400' },
  { id: 'software', icon: 'Smartphone', color: 'from-violet-500 to-purple-400' },
  { id: 'hosting', icon: 'Cloud', color: 'from-sky-500 to-blue-400' },
  { id: 'ads', icon: 'Megaphone', color: 'from-orange-500 to-amber-400' },
  { id: 'seo', icon: 'Search', color: 'from-green-500 to-emerald-400' },
  { id: 'branding', icon: 'Palette', color: 'from-pink-500 to-rose-400' },
  { id: 'content', icon: 'Clapperboard', color: 'from-fuchsia-500 to-pink-400' },
] as const

export type ServiceId = (typeof SERVICES)[number]['id']

export const COLOR_PRESETS = [
  { name: 'Indigo', hue: 245 },
  { name: 'Blue', hue: 220 },
  { name: 'Violet', hue: 270 },
  { name: 'Rose', hue: 340 },
  { name: 'Emerald', hue: 160 },
  { name: 'Orange', hue: 25 },
  { name: 'Cyan', hue: 195 },
]

// Labels are translated: `statuses.project.<status>`
export const PROJECT_STATUSES = {
  not_started: { color: 'bg-gray-500', text: 'text-gray-400' },
  in_progress: { color: 'bg-blue-500', text: 'text-blue-400' },
  review: { color: 'bg-amber-500', text: 'text-amber-400' },
  completed: { color: 'bg-green-500', text: 'text-green-400' },
}

export type ProjectStatus = keyof typeof PROJECT_STATUSES

// Labels are translated: `statuses.quote.<status>`
export const QUOTE_STATUSES = {
  pending: { color: 'text-amber-400', bg: 'bg-amber-400/10' },
  reviewed: { color: 'text-blue-400', bg: 'bg-blue-400/10' },
  accepted: { color: 'text-green-400', bg: 'bg-green-400/10' },
  rejected: { color: 'text-red-400', bg: 'bg-red-400/10' },
}

export type QuoteStatus = keyof typeof QUOTE_STATUSES
