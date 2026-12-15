import { BookOpen, Clock, Play, Sparkles, Trophy, Users } from 'lucide-react'
import { useState } from 'react'
import type { GenreSlug, SavedSession, StoryDefinition } from '../types/story'

interface HomeViewProps {
  stories: StoryDefinition[]
  sessions: Record<string, SavedSession>
  unlockedEndings: Record<string, string[]>
  onSelectStory: (story: StoryDefinition) => void
  onQuickLaunch: (story: StoryDefinition) => void
  onResumeStory: (story: StoryDefinition) => void
}

type GenreFilter = 'all' | GenreSlug

const GENRE_FILTERS: Array<{ key: GenreFilter; label: string; dot?: string }> = [
  { key: 'all', label: 'Tất cả' },
  { key: 'xuyen-khong', label: 'Xuyên Không Làm Giàu', dot: '#b088f0' },
  { key: 'ngon-tinh', label: 'Ngôn Tình', dot: '#e86080' },
  { key: 'hoc-duong', label: 'Học Đường', dot: '#f0c040' },
  { key: 'kinh-di', label: 'Kinh Dị · Sinh Tồn', dot: '#e84050' },
  { key: 'tu-tien', label: 'Tu Tiên · Kiếm Hiệp', dot: '#40d888' },
  { key: 'trinh-tham', label: 'Trinh Thám · Phá Án', dot: '#4060c8' },
  { key: 'cung-dau', label: 'Cung Đấu · Cổ Trang', dot: '#e06840' },
]

export function HomeView({
  stories,
  sessions,
  unlockedEndings,
  onSelectStory,
  onQuickLaunch,
  onResumeStory,
}: HomeViewProps) {
  const [heroIndex, setHeroIndex] = useState(0)
  const [genreFilter, setGenreFilter] = useState<GenreFilter>('all')

  const heroStories = stories.slice(0, 5)
  const filteredStories =
    genreFilter === 'all' ? stories : stories.filter((s) => s.genreSlug === genreFilter)

  const totalEndings = stories.reduce((sum, s) => sum + s.totalEndings, 0)

  return (
    <div className="pb-24 md:pb-16">
      {/* 5-Panel Interactive Horizontal Accordion Hero (faithful to truyennhapvai.com) */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#f0c040]">
              Truyện đề cử · {stories.length} thế giới, {totalEndings} kết cục chờ bạn mở khóa
            </p>
            <h1 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-[#f7f4ee] sm:text-3xl">
              Bạn là nhân vật chính
            </h1>
          </div>
          <p className="hidden text-xs text-[#9a94ad] md:block">
            Nhấn vào các dải bìa truyện bên cạnh để chuyển nhanh
          </p>
        </div>

        {/* Desktop 5-panel accordion stage */}
        <div className="hidden h-[470px] gap-2.5 md:flex">
          {heroStories.map((story, idx) => {
            const isActive = idx === heroIndex
            const saved = sessions[story.id]
            const unlockedCount = unlockedEndings[story.id]?.length ?? 0

            return (
              <div
                key={story.id}
                onClick={() => {
                  if (!isActive) setHeroIndex(idx)
                }}
                style={{
                  flex: isActive ? '5.2 1 0%' : '0.88 1 0%',
                  boxShadow: isActive ? `0 22px 60px -24px ${story.glowColor}` : undefined,
                }}
                className={`group relative min-w-[74px] overflow-hidden rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? 'border-white/15 bg-[#14121d]'
                    : 'cursor-pointer border-white/[0.07] bg-[#13111c] hover:border-white/25'
                }`}
              >
                <img
                  src={story.coverImage}
                  alt={story.title}
                  className={`h-full w-full object-cover object-top transition-transform duration-700 ${
                    isActive ? 'scale-[1.02]' : 'scale-105 brightness-50 group-hover:brightness-75'
                  }`}
                />

                {/* Scrim overlays */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0d0c12]/95 via-[#0d0c12]/72 to-[#0d0c12]/12'
                      : 'bg-gradient-to-t from-[#0d0c12]/95 via-[#0d0c12]/45 to-[#0d0c12]/40'
                  }`}
                />

                {/* Bottom genre glow bar */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${story.accentColor}, transparent)`,
                    opacity: isActive ? 0.95 : 0.55,
                  }}
                />

                {isActive ? (
                  <div className="absolute inset-0 flex flex-col justify-end p-7 lg:max-w-[76%] lg:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md"
                        style={{
                          borderColor: `${story.accentColor}55`,
                          backgroundColor: `${story.accentColor}22`,
                          color: '#fff',
                        }}
                      >
                        <span
                          className="rail-dot h-2 w-2 rounded-full"
                          style={{ backgroundColor: story.accentColor, color: story.accentColor }}
                        />
                        {story.genre}
                      </span>
                      {story.subgenres.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-black/45 px-2.5 py-1 text-[11px] text-[#c7c1d6] backdrop-blur-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h2 className="font-display mt-3.5 text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
                      {story.title}
                    </h2>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#c7c1d6]">
                      <span>
                        Vào vai <strong className="text-[#f5f1e8]">{story.protagonist}</strong>
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-[#f0c040]" />
                        {story.readCountDisplay} lượt đọc
                      </span>
                      <span className="flex items-center gap-1">
                        <Trophy className="h-3.5 w-3.5 text-[#f0c040]" />
                        {unlockedCount}/{story.totalEndings} kết cục
                      </span>
                    </div>

                    <p className="mt-4 line-clamp-3 max-w-xl text-sm leading-relaxed text-[#dbd6e5]">
                      {story.hook}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {saved && !saved.isCompleted ? (
                        <button
                          type="button"
                          onClick={() => onResumeStory(story)}
                          className="flex items-center gap-2 rounded-xl bg-[#f0c040] px-5 py-3 text-sm font-bold text-[#141006] shadow-[0_8px_28px_rgba(240,192,64,0.3)] transition-all hover:bg-[#f7d164]"
                        >
                          <Play className="h-4 w-4 fill-current" />
                          Tiếp tục Chương {saved.transcript[saved.transcript.length - 1]?.chapter ?? 1}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onQuickLaunch(story)}
                          className="flex items-center gap-2 rounded-xl bg-[#f0c040] px-5 py-3 text-sm font-bold text-[#141006] shadow-[0_8px_28px_rgba(240,192,64,0.3)] transition-all hover:bg-[#f7d164]"
                        >
                          <Sparkles className="h-4 w-4" />
                          Đọc thử miễn phí
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectStory(story)}
                        className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-[#f5f1e8] backdrop-blur-md transition-colors hover:bg-white/[0.12]"
                      >
                        Xem giới thiệu
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Vertical rotated strip title matching truyennhapvai.com's 5-panel accordion */
                  <div className="absolute inset-0 flex flex-col items-center justify-between py-5">
                    <span
                      className="rail-dot h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: story.accentColor, color: story.accentColor }}
                    />
                    <span
                      className="font-display whitespace-nowrap text-sm font-bold tracking-wide text-white/90 drop-shadow transition-colors group-hover:text-[#f7d56a]"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {story.title}
                    </span>
                    <span className="text-[11px] font-bold text-white/60">0{idx + 1}</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Mobile hero card + 5-story scrollable switcher */}
        <div className="md:hidden">
          {(() => {
            const story = heroStories[heroIndex] ?? heroStories[0]
            const saved = sessions[story.id]
            return (
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#14121d]">
                <div className="relative aspect-[4/5] w-full">
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c12] via-[#0d0c12]/65 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                      style={{ backgroundColor: `${story.accentColor}26`, color: '#fff' }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: story.accentColor }}
                      />
                      {story.genre}
                    </span>
                    <h2 className="font-display mt-2 text-2xl font-extrabold text-white">
                      {story.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#c7c1d6]">
                      Vai <strong className="text-white">{story.protagonist}</strong> · {story.readCountDisplay} lượt đọc
                    </p>
                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#dbd6e5]">
                      {story.hook}
                    </p>
                    <div className="mt-4 flex gap-2.5">
                      <button
                        type="button"
                        onClick={() => (saved && !saved.isCompleted ? onResumeStory(story) : onQuickLaunch(story))}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#f0c040] py-2.5 text-sm font-bold text-[#141006]"
                      >
                        <Sparkles className="h-4 w-4" />
                        {saved && !saved.isCompleted ? 'Tiếp tục đọc' : 'Đọc thử miễn phí'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectStory(story)}
                        className="rounded-xl border border-white/15 bg-white/[0.07] px-3.5 py-2.5 text-xs font-semibold text-white"
                      >
                        Chi tiết
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })()}

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {heroStories.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setHeroIndex(idx)}
                className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  idx === heroIndex
                    ? 'border-[#f0c040]/60 bg-[#f0c040]/12 text-[#f7d56a]'
                    : 'border-white/[0.08] bg-[#14121d] text-[#9a94ad]'
                }`}
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: s.accentColor }}
                />
                <span>{s.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog Section with genre filter pills & poster cards */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="rail-dot h-2.5 w-2.5 rounded-full bg-[#f0c040] text-[#f0c040]" />
            <h2 className="font-display text-xl font-bold text-[#f5f1e8] sm:text-2xl">
              Tuyển tập truyện nhập vai
            </h2>
            <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-xs text-[#9a94ad]">
              {filteredStories.length} truyện
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {GENRE_FILTERS.map((pill) => (
              <button
                key={pill.key}
                type="button"
                onClick={() => setGenreFilter(pill.key)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                  genreFilter === pill.key
                    ? 'border-[#f0c040]/60 bg-[#f0c040]/15 text-[#f7d56a]'
                    : 'border-white/[0.08] bg-[#14121d] text-[#9a94ad] hover:border-white/20 hover:text-[#f2efe9]'
                }`}
              >
                {pill.dot && (
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: pill.dot }}
                  />
                )}
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredStories.map((story) => {
            const globalRank = stories.findIndex((s) => s.id === story.id) + 1
            const saved = sessions[story.id]
            const unlockedCount = unlockedEndings[story.id]?.length ?? 0

            return (
              <article
                key={story.id}
                className="poster-lift group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#14121d] sm:flex-row"
                style={{
                  boxShadow: `0 16px 40px -24px ${story.glowColor}`,
                }}
              >
                {/* Portrait poster with top-right reader pill & bottom-left rank numeral */}
                <button
                  type="button"
                  onClick={() => onSelectStory(story)}
                  className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-[#1b1826] text-left sm:w-48 md:w-52"
                >
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c12]/90 via-transparent to-black/25" />

                  <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-[#f5f1e8] backdrop-blur-md">
                    <Users className="h-3 w-3 text-[#f0c040]" />
                    {story.readCountDisplay}
                  </span>

                  <span
                    className="font-display pointer-events-none absolute -bottom-2 left-3 text-6xl font-extrabold leading-none opacity-90 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
                    style={{ color: story.accentColor }}
                  >
                    {globalRank}
                  </span>
                </button>

                {/* Story metadata & CTA */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-medium text-[#d8d2e6]">{story.protagonist}</span>
                      <span
                        className="rail-dot h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: story.accentColor, color: story.accentColor }}
                      />
                      <span style={{ color: story.accentColor }} className="font-semibold">
                        {story.genre}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectStory(story)}
                      className="mt-1.5 block text-left"
                    >
                      <h3 className="font-display text-xl font-bold text-[#f5f1e8] transition-colors group-hover:text-[#f0c040]">
                        {story.title}
                      </h3>
                    </button>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#a8a2ba]">
                      {story.hook}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {story.subgenres.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[11px] text-[#9a94ad]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-white/[0.07] pt-4">
                    <div className="mb-3 flex items-center justify-between text-xs text-[#9a94ad]">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />~{story.estimatedMinutes} phút/nhánh
                      </span>
                      <span className="flex items-center gap-1 text-[#d8d2e6]">
                        <Trophy className="h-3.5 w-3.5 text-[#f0c040]" />
                        {unlockedCount}/{story.totalEndings} kết cục
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {saved && !saved.isCompleted ? (
                        <button
                          type="button"
                          onClick={() => onResumeStory(story)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#f0c040] px-3.5 py-2.5 text-xs font-bold text-[#141006] transition-colors hover:bg-[#f7d164]"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          Tiếp tục Chương {saved.transcript[saved.transcript.length - 1]?.chapter ?? 1}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onQuickLaunch(story)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#f0c040] px-3.5 py-2.5 text-xs font-bold text-[#141006] transition-colors hover:bg-[#f7d164]"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Nhập vai ngay
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectStory(story)}
                        className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-[#e6e1d9] transition-colors hover:bg-white/[0.09]"
                      >
                        Chi tiết
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Feature strip */}
      <section className="mx-auto mt-14 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/[0.08] bg-[#14121d]/80 p-6 sm:grid-cols-3">
          <div>
            <div className="text-sm font-bold text-[#f0c040]">
              {stories.length} truyện, {totalEndings} kết cục (Vui · Ẩn · Buồn)
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9a94ad]">
              Mỗi bộ dài trọn vẹn 15 chương: từ Xuyên Không Làm Giàu, Ngôn Tình, Học Đường đến Kinh Dị, Tu Tiên, Trinh Thám và Cung Đấu.
            </p>
          </div>
          <div>
            <div className="text-sm font-bold text-[#f0c040]">Chọn sai bị trừ điểm · Rẽ kết cục khác</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9a94ad]">
              Quyết định nóng vội sẽ trừ trực tiếp vào 3 thanh chỉ số; nếu thanh nào chạm đáy sẽ rẽ ngay sang Kết cục Buồn / Bi kịch riêng!
            </p>
          </div>
          <div>
            <div className="text-sm font-bold text-[#f0c040]">Hỗ trợ mở rộng AI Gemini</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9a94ad]">
              Chơi trọn vẹn offline trên trình duyệt, hoặc gắn Gemini API Key cá nhân để AI sáng tác diễn biến vô hạn.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto mt-14 max-w-6xl border-t border-white/[0.08] px-4 pt-8 text-xs text-[#8b859e] sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="font-display text-base font-bold text-[#f5f1e8]">
              Dora <span className="text-[#f0c040]">Truyện Nhập Vai</span>
            </div>
            <p className="mt-1">Bạn là nhân vật chính. Câu chuyện rẽ lối theo lựa chọn của bạn.</p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {stories.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectStory(s)}
                className="text-[#b6b0c7] transition-colors hover:text-[#f0c040]"
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
