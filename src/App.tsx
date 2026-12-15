import { useEffect, useState } from 'react'
import { AiSettingsModal } from './components/AiSettingsModal'
import { HomeView } from './components/HomeView'
import { LaunchModal } from './components/LaunchModal'
import { LibraryView } from './components/LibraryView'
import { Navbar, type ActiveTab } from './components/Navbar'
import { PasswordGate } from './components/PasswordGate'
import { ReaderView } from './components/ReaderView'
import { StoryDetailView } from './components/StoryDetailView'
import { STORIES, getStoryById } from './data/stories'
import {
  deleteSession,
  loadSessions,
  loadSettings,
  loadUnlockedEndings,
  saveSession,
  saveSettings,
  unlockEnding,
} from './lib/storage'
import { createNewSession } from './lib/storyEngine'
import type {
  PlayMode,
  ReaderSettings,
  ReadingStyle,
  SavedSession,
  StoryDefinition,
} from './types/story'

type RouteState =
  | { view: 'home' }
  | { view: 'library' }
  | { view: 'story'; storyId: string }
  | { view: 'reader'; storyId: string }

function parseHash(): RouteState {
  const hash = window.location.hash.replace(/^#/, '') || '/'
  if (hash === '/tu-truyen') return { view: 'library' }
  const storyMatch = hash.match(/^\/truyen\/([^/]+)$/)
  if (storyMatch) return { view: 'story', storyId: storyMatch[1] }
  const readMatch = hash.match(/^\/doc\/([^/]+)$/)
  if (readMatch) return { view: 'reader', storyId: readMatch[1] }
  return { view: 'home' }
}

function navigateHash(path: string) {
  window.location.hash = path
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const GATE_STORAGE_KEY = 'dora_tnv_unlocked_session'

function readGateUnlocked(): boolean {
  try {
    return sessionStorage.getItem(GATE_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => readGateUnlocked())
  const [route, setRoute] = useState<RouteState>(() => parseHash())
  const [sessions, setSessions] = useState<Record<string, SavedSession>>(() => loadSessions())
  const [unlockedEndings, setUnlockedEndings] = useState<Record<string, string[]>>(() =>
    loadUnlockedEndings(),
  )
  const [settings, setSettings] = useState<ReaderSettings>(() => loadSettings())
  const [launchStory, setLaunchStory] = useState<StoryDefinition | null>(null)
  const [aiModalOpen, setAiModalOpen] = useState(false)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route])

  const handleUpdateSession = (next: SavedSession) => {
    saveSession(next)
    setSessions((prev) => ({ ...prev, [next.storyId]: next }))
  }

  const handleDeleteSession = (storyId: string) => {
    deleteSession(storyId)
    setSessions((prev) => {
      const clone = { ...prev }
      delete clone[storyId]
      return clone
    })
  }

  const handleUnlockEnding = (storyId: string, endingId: string) => {
    const updated = unlockEnding(storyId, endingId)
    setUnlockedEndings(updated)
  }

  const handleSaveSettings = (next: ReaderSettings) => {
    saveSettings(next)
    setSettings(next)
  }

  const handleStartFresh = (story: StoryDefinition, style: ReadingStyle, mode: PlayMode) => {
    const fresh = createNewSession(story, style, mode)
    handleUpdateSession(fresh)
    setLaunchStory(null)
    navigateHash(`/doc/${story.slug}`)
  }

  const handleResumeStory = (story: StoryDefinition) => {
    if (!sessions[story.id]) {
      const fresh = createNewSession(story, 'medium', 'interactive')
      handleUpdateSession(fresh)
    }
    navigateHash(`/doc/${story.slug}`)
  }

  const activeTab: ActiveTab = route.view
  const savedCount = Object.keys(sessions).length
  const hasAiKey = settings.geminiApiKey.trim().length > 0

  // Resolve active story when on detail/reader route
  const currentStory =
    route.view === 'story' || route.view === 'reader'
      ? getStoryById(route.storyId) ?? STORIES[0]
      : undefined

  const otherStories = currentStory
    ? STORIES.filter((s) => s.id !== currentStory.id)
    : []
  const nextRecommendedStory = otherStories[0]

  // Ensure reader always has a valid session
  const activeReaderSession =
    route.view === 'reader' && currentStory
      ? sessions[currentStory.id] ?? createNewSession(currentStory, 'medium', 'interactive')
      : undefined

  const handleUnlockGate = () => {
    try {
      sessionStorage.setItem(GATE_STORAGE_KEY, '1')
    } catch {
      // ignore storage errors
    }
    setUnlocked(true)
  }

  const handleLockGate = () => {
    try {
      sessionStorage.removeItem(GATE_STORAGE_KEY)
    } catch {
      // ignore storage errors
    }
    setUnlocked(false)
  }

  if (!unlocked) {
    return <PasswordGate onUnlock={handleUnlockGate} />
  }

  return (
    <div className="min-h-screen bg-[#0d0c12] text-[#f2efe9]">
      {route.view !== 'reader' && (
        <Navbar
          activeTab={activeTab}
          savedCount={savedCount}
          hasAiKey={hasAiKey}
          onNavigateHome={() => navigateHash('/')}
          onNavigateLibrary={() => navigateHash('/tu-truyen')}
          onOpenAiSettings={() => setAiModalOpen(true)}
          onLockSite={handleLockGate}
        />
      )}

      {route.view === 'home' && (
        <HomeView
          stories={STORIES}
          sessions={sessions}
          unlockedEndings={unlockedEndings}
          onSelectStory={(story) => navigateHash(`/truyen/${story.slug}`)}
          onQuickLaunch={(story) => setLaunchStory(story)}
          onResumeStory={handleResumeStory}
        />
      )}

      {route.view === 'library' && (
        <LibraryView
          stories={STORIES}
          sessions={sessions}
          unlockedEndings={unlockedEndings}
          onResumeStory={handleResumeStory}
          onSelectStory={(story) => navigateHash(`/truyen/${story.slug}`)}
          onDeleteSession={handleDeleteSession}
        />
      )}

      {route.view === 'story' && currentStory && (
        <StoryDetailView
          story={currentStory}
          otherStories={otherStories}
          savedSession={sessions[currentStory.id]}
          unlockedEndingIds={unlockedEndings[currentStory.id] ?? []}
          onBack={() => navigateHash('/')}
          onOpenLaunch={() => setLaunchStory(currentStory)}
          onResume={() => handleResumeStory(currentStory)}
          onSelectOther={(story) => navigateHash(`/truyen/${story.slug}`)}
        />
      )}

      {route.view === 'reader' && currentStory && activeReaderSession && (
        <ReaderView
          story={currentStory}
          otherStory={nextRecommendedStory}
          session={activeReaderSession}
          settings={settings}
          unlockedEndingIds={unlockedEndings[currentStory.id] ?? []}
          onUpdateSession={handleUpdateSession}
          onUnlockEnding={handleUnlockEnding}
          onUpdateSettings={handleSaveSettings}
          onBackHome={() => navigateHash('/')}
          onOpenAiSettings={() => setAiModalOpen(true)}
          onSwitchStory={(story) => navigateHash(`/truyen/${story.slug}`)}
        />
      )}

      {launchStory && (
        <LaunchModal
          story={launchStory}
          hasAiKey={hasAiKey}
          onClose={() => setLaunchStory(null)}
          onStart={(style, mode) => handleStartFresh(launchStory, style, mode)}
          onOpenAiSettings={() => setAiModalOpen(true)}
        />
      )}

      {aiModalOpen && (
        <AiSettingsModal
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setAiModalOpen(false)}
        />
      )}
    </div>
  )
}

export default App
