import { ArrowLeft, BookOpen, Lightbulb, Play, RotateCcw, Sparkles, Trophy, Users } from 'lucide-react'
import type { SavedSession, StoryDefinition } from '../types/story'

interface StoryDetailViewProps {
  story: StoryDefinition
  otherStories: StoryDefinition[]
  savedSession?: SavedSession
  unlockedEndingIds: string[]
  onBack: () => void
  onOpenLaunch: () => void
  onResume: () => void
  onSelectOther: (story: StoryDefinition) => void
}

export function StoryDetailView({
  story,
  otherStories,
  savedSession,
  unlockedEndingIds,
  onBack,
  onOpenLaunch,
  onResume,
  onSelectOther,
}: StoryDetailViewProps) {
  const currentChapter =
    savedSession?.transcript[savedSession.transcript.length - 1]?.chapter ?? 1

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-6 sm:px-6 md:pb-16">
      {/* Breadcrumb matching truyennhapvai.com */}
      <div className="mb-6 flex items-center gap-2 text-xs text-[#9a94ad]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-[#c7c1d6] transition-colors hover:text-[#f0c040]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Trang chủ
        </button>
        <span>/</span>
        <span style={{ color: story.accentColor }}>{story.genre}</span>
        <span>/</span>
        <span className="truncate text-[#f5f1e8]">{story.title}</span>
      </div>

      {/* Main editorial showcase */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[280px_1fr] lg:grid-cols-[310px_1fr]">
        {/* Left portrait cover */}
        <div className="flex flex-col items-center md:items-start">
          <div
            className="relative w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/10 bg-[#14121d]"
            style={{ boxShadow: `0 24px 64px -20px ${story.glowColor}` }}
          >
            <img
              src={story.coverImage}
              alt={story.title}
              className="aspect-[3/4] w-full object-cover object-top"
            />
            <div
              className="h-1 w-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${story.accentColor}, transparent)`,
              }}
            />
          </div>

          <div className="mt-4 grid w-full max-w-[300px] grid-cols-2 gap-2.5 text-center">
            <div className="rounded-xl border border-white/[0.08] bg-[#14121d] p-3">
              <div className="flex items-center justify-center gap-1 text-sm font-bold text-[#f5f1e8]">
                <Users className="h-3.5 w-3.5 text-[#f0c040]" />
                {story.readCountDisplay}
              </div>
              <div className="mt-0.5 text-[11px] text-[#9a94ad]">Người đã nhập vai</div>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#14121d] p-3">
              <div className="flex items-center justify-center gap-1 text-sm font-bold text-[#f5f1e8]">
                <Trophy className="h-3.5 w-3.5 text-[#f0c040]" />
                {unlockedEndingIds.length}/{story.totalEndings}
              </div>
              <div className="mt-0.5 text-[11px] text-[#9a94ad]">Kết cục đã mở</div>
            </div>
          </div>
        </div>

        {/* Right details */}
        <div>
          <p className="text-xs font-semibold tracking-wide" style={{ color: story.accentColor }}>
            Truyện {story.genre} · Tương tác nhập vai
          </p>

          <h1 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {story.title}
          </h1>

          {/* Protagonist badge */}
          <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#f0c040]/25 bg-[#f0c040]/10 px-3.5 py-2 text-xs text-[#f7e2a4]">
            <Sparkles className="h-4 w-4 text-[#f0c040]" />
            <span>
              Bạn sẽ vào vai <strong className="text-white">{story.protagonist}</strong> ({story.protagonistAge})
            </span>
          </div>

          {/* Subgenre tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            {story.subgenres.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#c7c1d6]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Synopsis */}
          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9a94ad]">
              Tóm tắt bối cảnh
            </h2>
            <p className="font-prose mt-2.5 text-[15px] leading-[1.82] text-[#e5e0d7]">
              {story.synopsis}
            </p>
          </div>

          {/* Opening tip box matching truyennhapvai.com */}
          <div className="mt-5 rounded-xl border border-[#f0c040]/20 bg-[#171422] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#f0c040]">
              <Lightbulb className="h-4 w-4" />
              Gợi ý mở đầu
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#c9c3d8]">{story.openingTip}</p>
          </div>

          {/* Primary CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {savedSession && !savedSession.isCompleted ? (
              <>
                <button
                  type="button"
                  onClick={onResume}
                  className="flex items-center gap-2 rounded-xl bg-[#f0c040] px-6 py-3.5 text-sm font-bold text-[#141006] shadow-[0_10px_30px_rgba(240,192,64,0.28)] transition-all hover:bg-[#f7d164]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Tiếp tục Chương {currentChapter}
                </button>
                <button
                  type="button"
                  onClick={onOpenLaunch}
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3.5 text-sm font-semibold text-[#f5f1e8] transition-colors hover:bg-white/[0.1]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Bắt đầu lượt mới
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onOpenLaunch}
                className="flex items-center gap-2 rounded-xl bg-[#f0c040] px-6 py-3.5 text-sm font-bold text-[#141006] shadow-[0_10px_30px_rgba(240,192,64,0.28)] transition-all hover:bg-[#f7d164]"
              >
                <BookOpen className="h-4 w-4" />
                Chọn cách đọc và mở truyện
              </button>
            )}
          </div>

          {/* Cast cards */}
          <div className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9a94ad]">
              Nhân vật chính
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {story.characters.map((char) => (
                <div
                  key={char.name}
                  className="rounded-xl border border-white/[0.08] bg-[#14121d] p-3.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-[#0d0c12]"
                      style={{ backgroundColor: char.accent }}
                    >
                      {char.avatarInitials}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[#f5f1e8]">{char.name}</div>
                      <div className="truncate text-[11px] text-[#9a94ad]">{char.role}</div>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#b6b0c7]">{char.tagline}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Explore other stories */}
      {otherStories.length > 0 && (
        <div className="mt-14 border-t border-white/[0.08] pt-8">
          <h2 className="font-display text-lg font-bold text-[#f5f1e8]">
            Khám phá các thế giới khác
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {otherStories.slice(0, 4).map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onSelectOther(other)}
                className="poster-lift flex w-full items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#14121d] p-4 text-left hover:border-white/20"
              >
                <img
                  src={other.coverImage}
                  alt={other.title}
                  className="h-24 w-18 shrink-0 rounded-xl object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: other.accentColor }}
                    />
                    <span style={{ color: other.accentColor }} className="truncate font-semibold">
                      {other.genre}
                    </span>
                  </div>
                  <div className="font-display mt-1 truncate text-base font-bold text-[#f5f1e8]">
                    {other.title}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-[#9a94ad]">{other.hook}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
