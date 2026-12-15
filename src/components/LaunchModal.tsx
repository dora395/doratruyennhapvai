import { BookOpen, Sparkles, X, Zap } from 'lucide-react'
import { useState } from 'react'
import type { PlayMode, ReadingStyle, StoryDefinition } from '../types/story'

interface LaunchModalProps {
  story: StoryDefinition
  hasAiKey: boolean
  onClose: () => void
  onStart: (style: ReadingStyle, mode: PlayMode) => void
  onOpenAiSettings: () => void
}

export function LaunchModal({
  story,
  hasAiKey,
  onClose,
  onStart,
  onOpenAiSettings,
}: LaunchModalProps) {
  const [style, setStyle] = useState<ReadingStyle>('medium')
  const [mode, setMode] = useState<PlayMode>('interactive')

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-turn relative w-full max-w-lg rounded-t-2xl border border-white/[0.1] bg-[#14121d] p-5 shadow-2xl sm:rounded-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hộp thoại"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#9a94ad] transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-start gap-3.5 pr-8">
          <img
            src={story.coverImage}
            alt={story.title}
            className="h-20 w-14 shrink-0 rounded-lg border border-white/10 object-cover"
          />
          <div>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor: `${story.accentColor}22`,
                color: story.accentColor,
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: story.accentColor }}
              />
              {story.genre}
            </span>
            <h3 className="font-display mt-1 text-lg font-bold text-[#f5f1e8]">
              {story.title}
            </h3>
            <p className="text-xs text-[#9a94ad]">
              Nhập vai <span className="text-[#f2efe9]">{story.protagonist}</span> · {story.totalEndings} kết cục
            </p>
          </div>
        </div>

        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[#b6b0c7]">
          {story.hook}
        </p>

        {/* Pacing selector matching truyennhapvai.com */}
        <div className="mt-5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#9a94ad]">
            Chọn nhịp đọc
          </label>
          <div className="mt-2 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setStyle('medium')}
              className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                style === 'medium'
                  ? 'border-[#f0c040] bg-[#f0c040]/10 text-[#f5f1e8]'
                  : 'border-white/[0.08] bg-[#1a1726] text-[#9a94ad] hover:border-white/20'
              }`}
            >
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                <BookOpen className="h-4 w-4 text-[#f0c040]" />
                Vừa phải · Chi tiết
              </span>
              <span className="mt-1 text-xs text-[#9a94ad]">
                Văn phong giàu cảm xúc, mô tả không gian & nội tâm sâu.
              </span>
            </button>

            <button
              type="button"
              onClick={() => setStyle('brief')}
              className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                style === 'brief'
                  ? 'border-[#f0c040] bg-[#f0c040]/10 text-[#f5f1e8]'
                  : 'border-white/[0.08] bg-[#1a1726] text-[#9a94ad] hover:border-white/20'
              }`}
            >
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                <Zap className="h-4 w-4 text-[#f0c040]" />
                Ngắn gọn · Nhịp nhanh
              </span>
              <span className="mt-1 text-xs text-[#9a94ad]">
                Gọn gàng, đi thẳng vào cao trào và bước ngoặt.
              </span>
            </button>
          </div>
        </div>

        {/* Mode selector: Offline rich story vs optional Live Gemini AI */}
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#9a94ad]">
              Chế độ dẫn truyện
            </label>
            {!hasAiKey && (
              <button
                type="button"
                onClick={onOpenAiSettings}
                className="text-xs font-medium text-[#f0c040] hover:underline"
              >
                Gắn Gemini API Key
              </button>
            )}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setMode('interactive')}
              className={`rounded-xl border px-3 py-2.5 text-left text-xs transition-all ${
                mode === 'interactive'
                  ? 'border-[#f0c040]/80 bg-[#f0c040]/10 text-[#f5f1e8]'
                  : 'border-white/[0.08] bg-[#1a1726] text-[#9a94ad] hover:border-white/20'
              }`}
            >
              <div className="font-semibold">Tương tác phân nhánh</div>
              <div className="mt-0.5 text-[11px] text-[#9a94ad]">
                Chơi ngay không cần Key · 4 kết cục
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                if (hasAiKey) {
                  setMode('gemini-ai')
                } else {
                  onOpenAiSettings()
                }
              }}
              className={`rounded-xl border px-3 py-2.5 text-left text-xs transition-all ${
                mode === 'gemini-ai'
                  ? 'border-[#40d888] bg-[#40d888]/10 text-[#f5f1e8]'
                  : 'border-white/[0.08] bg-[#1a1726] text-[#9a94ad] hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-1 font-semibold">
                <Sparkles className="h-3.5 w-3.5 text-[#40d888]" />
                AI Gemini trực tiếp
              </div>
              <div className="mt-0.5 text-[11px] text-[#9a94ad]">
                {hasAiKey ? 'Sẵn sàng viết vô hạn' : 'Cần nhập API Key miễn phí'}
              </div>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onStart(style, mode)}
          className="mt-6 w-full rounded-xl bg-[#f0c040] px-5 py-3.5 text-sm font-bold text-[#141006] shadow-[0_8px_28px_rgba(240,192,64,0.28)] transition-all hover:bg-[#f7d164] active:scale-[0.99]"
        >
          Đọc và nhập vai ngay
        </button>
        <p className="mt-2.5 text-center text-xs text-[#8b859e]">
          Tự động lưu tiến độ và bộ sưu tập kết cục theo tài khoản của bạn
        </p>
      </div>
    </div>
  )
}
