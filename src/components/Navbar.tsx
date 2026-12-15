import { BookMarked, Compass, LogIn, LogOut, Sparkles } from 'lucide-react'
import type { AuthUser } from '../lib/auth'

export type ActiveTab = 'home' | 'library' | 'story' | 'reader'

interface NavbarProps {
  activeTab: ActiveTab
  savedCount: number
  hasAiKey: boolean
  currentUser: AuthUser | null
  onNavigateHome: () => void
  onNavigateLibrary: () => void
  onOpenAiSettings: () => void
  onOpenAuth: (mode?: 'login' | 'register') => void
  onLogout: () => void
}

export function Navbar({
  activeTab,
  savedCount,
  hasAiKey,
  currentUser,
  onNavigateHome,
  onNavigateLibrary,
  onOpenAiSettings,
  onOpenAuth,
  onLogout,
}: NavbarProps) {
  const initials = currentUser
    ? currentUser.displayName
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() ?? '')
        .join('') || 'U'
    : ''

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-white/[0.08] bg-[#0d0c12]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
          <button
            type="button"
            onClick={onNavigateHome}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#f0c040]/30 bg-[#171422] shadow-[0_0_20px_rgba(240,192,64,0.12)] transition-colors group-hover:border-[#f0c040]/60">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-[#f0c040]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M9 7h6M9 11h6" strokeLinecap="round" />
              </svg>
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-sm font-bold tracking-tight text-[#f5f1e8] sm:text-lg">
                Dora <span className="text-[#f0c040]">Truyện Nhập Vai</span>
              </span>
              <span className="hidden text-[11px] text-[#9a94ad] sm:block">
                Truyện tương tác tiếng Việt
              </span>
            </div>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            <button
              type="button"
              onClick={onNavigateHome}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                activeTab === 'home' || activeTab === 'story'
                  ? 'bg-white/[0.08] text-[#f5f1e8]'
                  : 'text-[#9a94ad] hover:bg-white/[0.04] hover:text-[#f2efe9]'
              }`}
            >
              <Compass className="h-4 w-4" />
              Trang chủ
            </button>
            <button
              type="button"
              onClick={onNavigateLibrary}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                activeTab === 'library'
                  ? 'bg-white/[0.08] text-[#f5f1e8]'
                  : 'text-[#9a94ad] hover:bg-white/[0.04] hover:text-[#f2efe9]'
              }`}
            >
              <BookMarked className="h-4 w-4" />
              Tủ truyện
              {savedCount > 0 && (
                <span className="rounded-full bg-[#f0c040]/20 px-1.5 py-0.5 text-[11px] font-semibold text-[#f0c040]">
                  {savedCount}
                </span>
              )}
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenAiSettings}
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all sm:flex ${
                hasAiKey
                  ? 'border-[#40d888]/40 bg-[#40d888]/10 text-[#6ee7a8] hover:bg-[#40d888]/20'
                  : 'border-white/12 bg-white/[0.04] text-[#c7c1d6] hover:border-white/25 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#f0c040]" />
              <span>{hasAiKey ? 'AI Bật' : 'Chế độ AI'}</span>
            </button>

            {currentUser ? (
              <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-[#161321] py-1 pl-1.5 pr-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f0c040] text-xs font-extrabold text-[#141006]">
                  {initials}
                </span>
                <span className="max-w-[95px] truncate text-xs font-semibold text-[#f5f1e8] sm:max-w-[130px]">
                  {currentUser.displayName}
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Đăng xuất"
                  aria-label="Đăng xuất"
                  className="ml-0.5 rounded-full p-1 text-[#9a94ad] transition-colors hover:bg-white/[0.08] hover:text-[#ff8a96]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="flex items-center gap-1.5 rounded-full bg-[#f0c040] px-4 py-1.5 text-xs font-bold text-[#141006] shadow-[0_6px_20px_rgba(240,192,64,0.25)] transition-all hover:bg-[#f7d164] sm:text-sm"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Đăng nhập</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile bottom navigation */}
      {activeTab !== 'reader' && (
        <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#0d0c12]/95 backdrop-blur-xl md:hidden">
          <div className="grid grid-cols-3">
            <button
              type="button"
              onClick={onNavigateHome}
              className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${
                activeTab === 'home' || activeTab === 'story' ? 'text-[#f0c040]' : 'text-[#9a94ad]'
              }`}
            >
              <Compass className="h-4 w-4" />
              Trang chủ
            </button>
            <button
              type="button"
              onClick={onNavigateLibrary}
              className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${
                activeTab === 'library' ? 'text-[#f0c040]' : 'text-[#9a94ad]'
              }`}
            >
              <BookMarked className="h-4 w-4" />
              Tủ truyện{savedCount > 0 ? ` (${savedCount})` : ''}
            </button>
            <button
              type="button"
              onClick={onOpenAiSettings}
              className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${
                hasAiKey ? 'text-[#6ee7a8]' : 'text-[#9a94ad]'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              {hasAiKey ? 'AI Bật' : 'Chế độ AI'}
            </button>
          </div>
        </nav>
      )}
    </>
  )
}
