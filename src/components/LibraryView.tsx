import { BookMarked, HeartCrack, Play, Trash2, Trophy } from 'lucide-react'
import { getAllStoryEndings } from '../lib/storyEngine'
import type { EndingInfo, SavedSession, StoryDefinition } from '../types/story'

interface LibraryViewProps {
  stories: StoryDefinition[]
  sessions: Record<string, SavedSession>
  unlockedEndings: Record<string, string[]>
  onResumeStory: (story: StoryDefinition) => void
  onSelectStory: (story: StoryDefinition) => void
  onDeleteSession: (storyId: string) => void
}

function getTierTag(tier: EndingInfo['tier']) {
  if (tier === 'sad' || tier === 'dark') {
    return { label: 'Buồn / Bi kịch', cls: 'bg-[#e84050]/20 text-[#ff8a96]' }
  }
  if (tier === 'secret') {
    return { label: 'Kết cục Ẩn', cls: 'bg-[#b088f0]/20 text-[#d4b8ff]' }
  }
  if (tier === 'true') {
    return { label: 'Viên mãn', cls: 'bg-[#f0c040]/20 text-[#f7d56a]' }
  }
  return { label: 'Kết cục Vui', cls: 'bg-[#40d888]/20 text-[#7beeb0]' }
}

export function LibraryView({
  stories,
  sessions,
  unlockedEndings,
  onResumeStory,
  onSelectStory,
  onDeleteSession,
}: LibraryViewProps) {
  const activeSessions = stories
    .map((story) => ({ story, session: sessions[story.id] }))
    .filter((item): item is { story: StoryDefinition; session: SavedSession } => Boolean(item.session))

  const totalEndings = stories.reduce(
    (sum, s) => sum + Math.max(s.totalEndings, getAllStoryEndings(s).length),
    0,
  )
  const totalUnlocked = stories.reduce(
    (sum, s) => sum + (unlockedEndings[s.id]?.length ?? 0),
    0,
  )

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-8 sm:px-6 md:pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <p className="text-xs font-semibold text-[#f0c040]">Lưu trữ cục bộ trên trình duyệt</p>
          <h1 className="font-display mt-1 text-2xl font-extrabold text-white sm:text-3xl">
            Tủ truyện của bạn
          </h1>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#14121d] px-4 py-2.5 text-xs">
          <Trophy className="h-4 w-4 text-[#f0c040]" />
          <span className="text-[#9a94ad]">Tổng kết cục đã mở:</span>
          <strong className="text-sm text-[#f5f1e8]">
            {totalUnlocked}/{totalEndings}
          </strong>
        </div>
      </div>

      {/* Active reading progress */}
      <section className="mt-8">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9a94ad]">
          Đang đọc gần đây
        </h2>

        {activeSessions.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-[#14121d]/60 p-8 text-center">
            <BookMarked className="mx-auto h-9 w-9 text-[#68627a]" />
            <p className="mt-3 text-sm font-semibold text-[#f2efe9]">Chưa có lịch sử đọc nào</p>
            <p className="mt-1 text-xs text-[#9a94ad]">
              Chọn một trong {stories.length} truyện bên dưới để bắt đầu nhập vai — tiến độ sẽ tự động lưu lại.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {stories.slice(0, 6).map((story) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => onSelectStory(story)}
                  className="rounded-xl border border-[#f0c040]/35 bg-[#f0c040]/12 px-3.5 py-2 text-xs font-semibold text-[#f7d56a] hover:bg-[#f0c040]/20"
                >
                  {story.title}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {activeSessions.map(({ story, session }) => {
              const lastEntry = session.transcript[session.transcript.length - 1]
              return (
                <div
                  key={story.id}
                  className="flex gap-4 rounded-2xl border border-white/[0.08] bg-[#14121d] p-4"
                >
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    className="h-28 w-20 shrink-0 rounded-xl object-cover object-top"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[11px] font-semibold"
                          style={{ color: story.accentColor }}
                        >
                          {story.genre}
                        </span>
                        <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-[#b6b0c7]">
                          {session.mode === 'gemini-ai'
                            ? 'AI Gemini'
                            : session.style === 'brief'
                              ? 'Nhịp nhanh'
                              : 'Chi tiết'}
                        </span>
                      </div>
                      <h3 className="font-display mt-1 truncate text-base font-bold text-[#f5f1e8]">
                        {story.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#9a94ad]">
                        {session.isCompleted
                          ? `Đã hoàn thành (${session.transcript.length} chương)`
                          : `Đang ở Chương ${lastEntry?.chapter ?? 1}/15: ${lastEntry?.chapterTitle ?? ''}`}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onResumeStory(story)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#f0c040] px-3 py-2 text-xs font-bold text-[#141006] hover:bg-[#f7d164]"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        {session.isCompleted ? 'Xem lại hành trình' : 'Đọc tiếp'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteSession(story.id)}
                        title="Xóa bản lưu này"
                        className="rounded-lg border border-white/10 p-2 text-[#9a94ad] hover:border-red-500/40 hover:text-red-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      {/* Endings gallery including both Happy & Sad/Collapse endings */}
      <section className="mt-10">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9a94ad]">
          Bộ sưu tập kết cục (Vui · Ẩn · Buồn)
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {stories.map((story) => {
            const endings = getAllStoryEndings(story)
            const unlockedSet = new Set(unlockedEndings[story.id] ?? [])

            return (
              <div
                key={story.id}
                className="rounded-2xl border border-white/[0.08] bg-[#14121d] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectStory(story)}
                    className="font-display text-base font-bold text-[#f5f1e8] hover:text-[#f0c040]"
                  >
                    {story.title}
                  </button>
                  <span className="text-xs font-semibold text-[#f0c040]">
                    {unlockedSet.size}/{endings.length}
                  </span>
                </div>

                <div className="mt-3.5 space-y-2">
                  {endings.map((ending) => {
                    const isUnlocked = unlockedSet.has(ending.id)
                    const tag = getTierTag(ending.tier)
                    const isSad = ending.tier === 'sad' || ending.tier === 'dark'

                    return (
                      <div
                        key={ending.id}
                        className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                          isUnlocked
                            ? isSad
                              ? 'border-[#e84050]/35 bg-[#e84050]/[0.08]'
                              : 'border-[#f0c040]/30 bg-[#f0c040]/[0.07]'
                            : 'border-white/[0.06] bg-white/[0.02] opacity-65'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 font-semibold text-[#f5f1e8]">
                            {isUnlocked && isSad && (
                              <HeartCrack className="h-3.5 w-3.5 text-[#ff7a88]" />
                            )}
                            {isUnlocked ? ending.title : '??? · Kết cục chưa mở khóa'}
                          </span>
                          <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${tag.cls}`}>
                            {tag.label}
                          </span>
                        </div>
                        {isUnlocked && (
                          <p className="mt-1 text-[11px] leading-relaxed text-[#b6b0c7]">
                            {ending.subtitle}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
