import { useEffect, useState } from 'react'
import { AiSettingsModal } from './components/AiSettingsModal'
import { AuthModal } from './components/AuthModal'
import { HomeView } from './components/HomeView'
import { LaunchModal } from './components/LaunchModal'
import { LibraryView } from './components/LibraryView'
import { Navbar, type ActiveTab } from './components/Navbar'
import { ReaderView } from './components/ReaderView'
import { StoryDetailView } from './components/StoryDetailView'
import { STORIES, getStoryById } from './data/stories'
import { loadCurrentUser, logoutAccount, type AuthUser } from './lib/auth'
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

type PendingReadAction =
  | { type: 'launch'; story: StoryDefinition }
  | { type: 'resume'; story: StoryDefinition }
  | null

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

export function App() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => loadCurrentUser())
  const [route, setRoute] = useState<RouteState>(() => parseHash())
  const [sessions, setSessions] = useState<Record<string, SavedSession>>(() => loadSessions())
  const [unlockedEndings, setUnlockedEndings] = useState<Record<string, string[]>>(() =>
    loadUnlockedEndings(),
  )
  const [settings, setSettings] = useState<ReaderSettings>(() => loadSettings())
  const [launchStory, setLaunchStory] = useState<StoryDefinition | null>(null)
  const [aiModalOpen, setAiModalOpen] = useState(false)
  const [authModal, setAuthModal] = useState<{
    open: boolean
    mode: 'login' | 'register'
    reason?: string
  }>({ open: false, mode: 'login' })
  const [pendingAction, setPendingAction] = useState<PendingReadAction>(null)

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

  // Guard direct #/doc/:slug navigation when not logged in
  useEffect(() => {
    if (route.view === 'reader' && !currentUser) {
      const targetStory = getStoryById(route.storyId) ?? STORIES[0]
      setPendingAction({ type: 'resume', story: targetStory })
      setAuthModal({
        open: true,
        mode: 'login',
        reason: `Bạn cần đăng nhập hoặc đăng ký tài khoản để bắt đầu đọc «${targetStory.title}».`,
      })
      navigateHash(`/truyen/${targetStory.slug}`)
    }
  }, [route, currentUser])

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
    if (!currentUser) {
      setLaunchStory(null)
      setPendingAction({ type: 'launch', story })
      setAuthModal({
        open: true,
        mode: 'login',
        reason: `Đăng nhập hoặc tạo tài khoản mới để bắt đầu đọc «${story.title}».`,
      })
      return
    }
    const fresh = createNewSession(story, style, mode)
    handleUpdateSession(fresh)
    setLaunchStory(null)
    navigateHash(`/doc/${story.slug}`)
  }

  const handleRequestLaunch = (story: StoryDefinition) => {
    if (!currentUser) {
      setPendingAction({ type: 'launch', story })
      setAuthModal({
        open: true,
        mode: 'login',
        reason: `Đăng nhập hoặc đăng ký tài khoản trước khi mở đọc «${story.title}».`,
      })
      return
    }
    setLaunchStory(story)
  }

  const handleResumeStory = (story: StoryDefinition) => {
    if (!currentUser) {
      setPendingAction({ type: 'resume', story })
      setAuthModal({
        open: true,
        mode: 'login',
        reason: `Đăng nhập tài khoản để tiếp tục đọc «${story.title}».`,
      })
      return
    }
    if (!sessions[story.id]) {
      const fresh = createNewSession(story, 'medium', 'interactive')
      handleUpdateSession(fresh)
    }
    navigateHash(`/doc/${story.slug}`)
  }

  const handleAuthSuccess = (user: AuthUser) => {
    setCurrentUser(user)
    setAuthModal({ open: false, mode: 'login' })

    if (pendingAction) {
      const action = pendingAction
      setPendingAction(null)
      if (action.type === 'launch') {
        setLaunchStory(action.story)
      } else {
        if (!sessions[action.story.id]) {
          const fresh = createNewSession(action.story, 'medium', 'interactive')
          handleUpdateSession(fresh)
        }
        navigateHash(`/doc/${action.story.slug}`)
      }
    }
  }

  const handleLogout = () => {
    logoutAccount()
    setCurrentUser(null)
    setLaunchStory(null)
    if (route.view === 'reader') {
      navigateHash('/')
    }
  }

  const activeTab: ActiveTab = route.view
  const savedCount = Object.keys(sessions).length
  const hasAiKey = settings.geminiApiKey.trim().length > 0

  const currentStory =
    route.view === 'story' || route.view === 'reader'
      ? getStoryById(route.storyId) ?? STORIES[0]
      : undefined

  const otherStories = currentStory ? STORIES.filter((s) => s.id !== currentStory.id) : []
  const nextRecommendedStory = otherStories[0]

  const activeReaderSession =
    route.view === 'reader' && currentStory && currentUser
      ? sessions[currentStory.id] ?? createNewSession(currentStory, 'medium', 'interactive')
      : undefined

  return (
    <div className="min-h-screen bg-[#0d0c12] text-[#f2efe9]">
      {route.view !== 'reader' && (
        <Navbar
          activeTab={activeTab}
          savedCount={savedCount}
          hasAiKey={hasAiKey}
          currentUser={currentUser}
          onNavigateHome={() => navigateHash('/')}
          onNavigateLibrary={() => navigateHash('/tu-truyen')}
          onOpenAiSettings={() => setAiModalOpen(true)}
          onOpenAuth={(mode = 'login') => setAuthModal({ open: true, mode })}
          onLogout={handleLogout}
        />
      )}

      {route.view === 'home' && (
        <HomeView
          stories={STORIES}
          sessions={sessions}
          unlockedEndings={unlockedEndings}
          onSelectStory={(story) => navigateHash(`/truyen/${story.slug}`)}
          onQuickLaunch={handleRequestLaunch}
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
          onOpenLaunch={() => handleRequestLaunch(currentStory)}
          onResume={() => handleResumeStory(currentStory)}
          onSelectOther={(story) => navigateHash(`/truyen/${story.slug}`)}
        />
      )}

      {route.view === 'reader' && currentStory && activeReaderSession && currentUser && (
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

      {launchStory && currentUser && (
        <LaunchModal
          story={launchStory}
          hasAiKey={hasAiKey}
          onClose={() => setLaunchStory(null)}
          onStart={(style, mode) => handleStartFresh(launchStory, style, mode)}
          onOpenAiSettings={() => setAiModalOpen(true)}
        />
      )}

      {authModal.open && (
        <AuthModal
          initialMode={authModal.mode}
          reasonMessage={authModal.reason}
          onSuccess={handleAuthSuccess}
          onClose={() => {
            setAuthModal({ open: false, mode: 'login' })
            setPendingAction(null)
          }}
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
