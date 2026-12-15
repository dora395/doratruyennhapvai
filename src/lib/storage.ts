import type { ReaderSettings, SavedSession } from '../types/story'

const SESSIONS_KEY = 'dora_tnv_sessions_v2'
const ENDINGS_KEY = 'dora_tnv_endings_v1'
const SETTINGS_KEY = 'dora_tnv_settings_v1'

export const DEFAULT_SETTINGS: ReaderSettings = {
  fontSize: 'md',
  showStatsHud: true,
  geminiApiKey: '',
  geminiModel: 'gemini-2.5-flash',
}

export function loadSessions(): Record<string, SavedSession> {
  try {
    const raw = localStorage.getItem(SESSIONS_KEY)
    if (!raw) return {}
    return JSON.parse(raw) as Record<string, SavedSession>
  } catch {
    return {}
  }
}

export function saveSession(session: SavedSession): void {
  const all = loadSessions()
  all[session.storyId] = session
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(all))
}

export function deleteSession(storyId: string): void {
  const all = loadSessions()
  delete all[storyId]
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(all))
}

export function loadUnlockedEndings(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(ENDINGS_KEY)
    if (!raw) return {}
    return JSON.parse(raw) as Record<string, string[]>
  } catch {
    return {}
  }
}

export function unlockEnding(storyId: string, endingId: string): Record<string, string[]> {
  const all = loadUnlockedEndings()
  const existing = all[storyId] ?? []
  if (!existing.includes(endingId)) {
    all[storyId] = [...existing, endingId]
    localStorage.setItem(ENDINGS_KEY, JSON.stringify(all))
  }
  return all
}

export function loadSettings(): ReaderSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<ReaderSettings>) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(settings: ReaderSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}
