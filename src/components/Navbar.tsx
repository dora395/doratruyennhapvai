import { BookMarked, Compass, Lock, Sparkles } from 'lucide-react'

export type ActiveTab = 'home' | 'library' | 'story' | 'reader'

interface NavbarProps {
  activeTab: ActiveTab
  savedCount: number
  hasAiKey: boolean
  onNavigateHome: () => void
  onNavigateLibrary: () => void
  onOpenAiSettings: () => void
  onLockSite: () => void
}

export function Navbar({
  activeTab,
  savedCount,
  hasAiKey,
  onNavigateHome,
  onNavigateLibrary,
  onOpenAiSettings,
  onLockSite,
}: NavbarProps) {
  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-white/[0.08] bg-[#0d0c12]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={onNavigateHome}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#f0c040]/30 bg-[#171422] shadow-[0_0_20px_rgba(240,192,64,0.12)] transition-colors group-hover:border-[#f0c040]/60">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#f0c040]" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 7h6M9 11h6" strokeLinecap="round" />
              </svg>
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-base font-bold tracking-tight text-[#f5f1e8] sm:text-lg">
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
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                hasAiKey
                  ? 'border-[#40d888]/40 bg-[#40d888]/10 text-[#6ee7a8] hover:bg-[#40d888]/20'
                  : 'border-[#f0c040]/35 bg-[#f0c040]/12 text-[#f7d56a] hover:border-[#f0c040]/60 hover:bg-[#f0c040]/20'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{hasAiKey ? 'AI Đã Bật' : 'Chế độ AI'}</span>
            </button>
            <button
              type="button"
              onClick={onLockSite}
              title="Khóa lại trang"
              aria-label="Khóa lại trang"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#9a94ad] transition-colors hover:border-[#f0c040]/40 hover:text-[#f0c040]"
            >
              <Lock className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom navigation matching truyennhapvai.com */}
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
