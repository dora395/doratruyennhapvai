import {
  ArrowLeft,
  BarChart3,
  Download,
  Edit3,
  Loader2,
  Lock,
  RotateCcw,
  Send,
  Settings2,
  Sparkles,
  Trophy,
  Undo2,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { generateGeminiContinuation } from '../lib/gemini'
import {
  applyStatDeltas,
  createNewSession,
  exportSessionToText,
  getNodeParagraphs,
  isChoiceUnlocked,
  resolveCustomActionOffline,
} from '../lib/storyEngine'
import type {
  FontSize,
  ReaderSettings,
  SavedSession,
  StoryChoice,
  StoryDefinition,
  TranscriptEntry,
} from '../types/story'
import { ProseText } from './ProseText'

interface ReaderViewProps {
  story: StoryDefinition
  otherStory?: StoryDefinition
  session: SavedSession
  settings: ReaderSettings
  unlockedEndingIds: string[]
  onUpdateSession: (next: SavedSession) => void
  onUnlockEnding: (storyId: string, endingId: string) => void
  onUpdateSettings: (next: ReaderSettings) => void
  onBackHome: () => void
  onOpenAiSettings: () => void
  onSwitchStory: (story: StoryDefinition) => void
}

const FONT_SIZE_CLASS: Record<FontSize, string> = {
  sm: 'text-[15px]',
  md: 'text-[17px]',
  lg: 'text-[19px]',
}

export function ReaderView({
  story,
  otherStory,
  session,
  settings,
  unlockedEndingIds,
  onUpdateSession,
  onUnlockEnding,
  onUpdateSettings,
  onBackHome,
  onOpenAiSettings,
  onSwitchStory,
}: ReaderViewProps) {
  const [composerOpen, setComposerOpen] = useState(false)
  const [customText, setCustomText] = useState('')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const currentNode = story.nodes[session.currentNodeId] ?? story.nodes[story.startNodeId]
  const lastTurn = session.transcript[session.transcript.length - 1]
  const isAiMode = session.mode === 'gemini-ai'

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [session.transcript.length, isGenerating])

  useEffect(() => {
    if (composerOpen) {
      textareaRef.current?.focus()
    }
  }, [composerOpen])

  const commitAiTurn = async (actionText: string, isCustom: boolean) => {
    if (!settings.geminiApiKey) {
      setErrorMsg('Chưa có Gemini API Key. Hãy nhập Key trong mục Chế độ AI hoặc chuyển về chế độ Tương tác phân nhánh.')
      return
    }
    setErrorMsg(null)
    setIsGenerating(true)
    setComposerOpen(false)
    setCustomText('')

    try {
      const result = await generateGeminiContinuation({
        apiKey: settings.geminiApiKey,
        model: settings.geminiModel,
        story,
        style: session.style,
        stats: session.stats,
        transcript: session.transcript,
        playerAction: actionText,
      })

      const nextStats = applyStatDeltas(story, session.stats, result.statDeltas)
      const nextChapter = (lastTurn?.chapter ?? 1) + 1
      const entry: TranscriptEntry = {
        id: `turn-${session.transcript.length + 1}-${Date.now()}`,
        turn: session.transcript.length + 1,
        chapter: nextChapter,
        chapterTitle: result.chapterTitle,
        location: result.location,
        playerChoiceText: actionText,
        isCustomInput: isCustom,
        paragraphs: result.paragraphs,
        statDeltas: result.statDeltas,
        isAiGenerated: true,
      }

      onUpdateSession({
        ...session,
        stats: nextStats,
        transcript: [...session.transcript, entry],
        aiSuggestedChoices: result.choices,
        updatedAt: Date.now(),
      })
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể kết nối tới Gemini API.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSelectChoice = (choice: StoryChoice) => {
    if (!isChoiceUnlocked(choice, session.stats)) return
    setErrorMsg(null)

    if (isAiMode) {
      void commitAiTurn(choice.text, false)
      return
    }

    const nextNode = story.nodes[choice.nextNodeId]
    if (!nextNode) return

    const nextStats = applyStatDeltas(story, session.stats, choice.effects)
    const entry: TranscriptEntry = {
      id: `turn-${session.transcript.length + 1}-${Date.now()}`,
      turn: session.transcript.length + 1,
      chapter: nextNode.chapter,
      chapterTitle: nextNode.chapterTitle,
      location: nextNode.location,
      playerChoiceText: choice.text,
      paragraphs: getNodeParagraphs(nextNode, session.style),
      statDeltas: choice.effects,
      nodeId: nextNode.id,
      ending: nextNode.ending,
    }

    const isCompleted = Boolean(nextNode.ending)
    if (nextNode.ending) {
      onUnlockEnding(story.id, nextNode.ending.id)
    }

    onUpdateSession({
      ...session,
      currentNodeId: nextNode.id,
      stats: nextStats,
      transcript: [...session.transcript, entry],
      updatedAt: Date.now(),
      isCompleted,
      endingId: nextNode.ending?.id,
    })
  }

  const handleSubmitCustom = () => {
    const trimmed = customText.trim()
    if (!trimmed || isGenerating) return
    setErrorMsg(null)

    if (isAiMode) {
      void commitAiTurn(trimmed, true)
      return
    }

    const { nextNode, reactionParagraph, effects } = resolveCustomActionOffline(
      story,
      currentNode,
      trimmed,
      session.stats,
    )
    const nextStats = applyStatDeltas(story, session.stats, effects)
    const entry: TranscriptEntry = {
      id: `turn-${session.transcript.length + 1}-${Date.now()}`,
      turn: session.transcript.length + 1,
      chapter: nextNode.chapter,
      chapterTitle: nextNode.chapterTitle,
      location: nextNode.location,
      playerChoiceText: trimmed,
      isCustomInput: true,
      customReaction: reactionParagraph,
      paragraphs: getNodeParagraphs(nextNode, session.style),
      statDeltas: effects,
      nodeId: nextNode.id,
      ending: nextNode.ending,
    }

    const isCompleted = Boolean(nextNode.ending)
    if (nextNode.ending) {
      onUnlockEnding(story.id, nextNode.ending.id)
    }

    setCustomText('')
    setComposerOpen(false)

    onUpdateSession({
      ...session,
      currentNodeId: nextNode.id,
      stats: nextStats,
      transcript: [...session.transcript, entry],
      updatedAt: Date.now(),
      isCompleted,
      endingId: nextNode.ending?.id,
    })
  }

  const handleUndoTurn = () => {
    if (session.transcript.length <= 1) return
    const trimmedTranscript = session.transcript.slice(0, -1)
    const previousEntry = trimmedTranscript[trimmedTranscript.length - 1]

    // Recompute stats cleanly from initial + remaining transcript deltas
    let recomputed = story.stats.reduce<Record<string, number>>((acc, s) => {
      acc[s.key] = s.initial
      return acc
    }, {})
    for (const entry of trimmedTranscript) {
      recomputed = applyStatDeltas(story, recomputed, entry.statDeltas)
    }

    onUpdateSession({
      ...session,
      currentNodeId: previousEntry.nodeId ?? story.startNodeId,
      stats: recomputed,
      transcript: trimmedTranscript,
      updatedAt: Date.now(),
      isCompleted: false,
      endingId: undefined,
    })
  }

  const handleRestart = () => {
    const fresh = createNewSession(story, session.style, session.mode)
    onUpdateSession(fresh)
    setSettingsOpen(false)
    setErrorMsg(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleToggleStyle = () => {
    const nextStyle = session.style === 'medium' ? 'brief' : 'medium'
    // Re-render offline transcript paragraphs in the newly selected pacing
    const updatedTranscript = session.transcript.map((entry) => {
      if (entry.isAiGenerated || !entry.nodeId) return entry
      const node = story.nodes[entry.nodeId]
      if (!node) return entry
      return { ...entry, paragraphs: getNodeParagraphs(node, nextStyle) }
    })
    onUpdateSession({
      ...session,
      style: nextStyle,
      transcript: updatedTranscript,
      updatedAt: Date.now(),
    })
  }

  const handleExportTxt = () => {
    const content = exportSessionToText(story, session)
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${story.slug}-hanh-trinh.txt`
    a.click()
    URL.revokeObjectURL(url)
    setSettingsOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#0d0c12] pb-20">
      {/* Sticky top reader bar matching truyennhapvai.com */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0d0c12]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onBackHome}
              title="Quay lại trang chủ"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#c7c1d6] transition-colors hover:bg-white/[0.07] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <img
              src={story.coverImage}
              alt={story.title}
              className="h-8 w-6 shrink-0 rounded object-cover"
            />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-[#f5f1e8]">{story.title}</div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#9a94ad]">
                <span style={{ color: story.accentColor }}>{story.genre}</span>
                <span>·</span>
                <span>
                  {isAiMode
                    ? 'AI Gemini'
                    : session.style === 'brief'
                      ? 'Nhịp nhanh'
                      : 'Chi tiết'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({ ...settings, showStatsHud: !settings.showStatsHud })
              }
              title="Bật/tắt chỉ số nhân vật"
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                settings.showStatsHud
                  ? 'border-[#f0c040]/40 bg-[#f0c040]/12 text-[#f7d56a]'
                  : 'border-white/[0.08] bg-white/[0.03] text-[#9a94ad] hover:text-white'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Chỉ số</span>
            </button>

            {session.transcript.length > 1 && (
              <button
                type="button"
                onClick={handleUndoTurn}
                title="Quay lại bước trước"
                className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-[#c7c1d6] hover:bg-white/[0.08] hover:text-white"
              >
                <Undo2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Lùi bước</span>
              </button>
            )}

            <div className="relative">
              <button
                type="button"
                onClick={() => setSettingsOpen((prev) => !prev)}
                title="Tùy chỉnh đọc"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#c7c1d6] hover:bg-white/[0.08] hover:text-white"
              >
                <Settings2 className="h-4 w-4" />
              </button>

              {settingsOpen && (
                <div className="animate-turn absolute right-0 top-10 z-50 w-64 rounded-2xl border border-white/10 bg-[#161321] p-4 shadow-2xl">
                  <div className="text-xs font-semibold text-[#9a94ad]">Cỡ chữ đọc truyện</div>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { k: 'sm', l: 'Nhỏ' },
                        { k: 'md', l: 'Vừa' },
                        { k: 'lg', l: 'Lớn' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.k}
                        type="button"
                        onClick={() => onUpdateSettings({ ...settings, fontSize: opt.k })}
                        className={`rounded-lg py-1.5 text-xs font-semibold ${
                          settings.fontSize === opt.k
                            ? 'bg-[#f0c040] text-[#141006]'
                            : 'bg-white/[0.05] text-[#c7c1d6] hover:bg-white/[0.1]'
                        }`}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>

                  <div className="mt-3.5 border-t border-white/[0.08] pt-3">
                    <button
                      type="button"
                      onClick={handleToggleStyle}
                      className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-xs text-[#e5e0d7] hover:bg-white/[0.06]"
                    >
                      <span>Nhịp đọc</span>
                      <span className="font-semibold text-[#f0c040]">
                        {session.style === 'brief' ? 'Ngắn gọn' : 'Chi tiết'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSettingsOpen(false)
                        onOpenAiSettings()
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-xs text-[#e5e0d7] hover:bg-white/[0.06]"
                    >
                      <span>Chế độ AI Gemini</span>
                      <span className="font-semibold text-[#6ee7a8]">
                        {settings.geminiApiKey ? 'Đã gắn Key' : 'Cài đặt'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleExportTxt}
                      className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs text-[#e5e0d7] hover:bg-white/[0.06]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#f0c040]" />
                      Tải bản truyện (.txt)
                    </button>
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs text-red-300 hover:bg-red-500/10"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Đọc lại từ Chương 1
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Collapsible Protagonist Stats HUD */}
        {settings.showStatsHud && (
          <div className="border-t border-white/[0.06] bg-[#110f19]/90">
            <div className="mx-auto grid max-w-3xl grid-cols-3 gap-3 px-4 py-2">
              {story.stats.map((stat) => {
                const value = session.stats[stat.key] ?? stat.initial
                return (
                  <div key={stat.key} className="min-w-0">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="truncate text-[#9a94ad]">{stat.label}</span>
                      <span className="font-bold text-[#f5f1e8]">{value}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.max(4, Math.min(100, value))}%`,
                          backgroundColor: stat.color,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main distraction-free vertical reading column */}
      <main className="mx-auto max-w-[680px] px-4 pt-6 sm:px-6">
        {/* Story opening card matching truyennhapvai.com */}
        <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#14121d] p-4">
          <img
            src={story.coverImage}
            alt={story.title}
            className="h-20 w-15 shrink-0 rounded-xl object-cover object-top"
          />
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#f0c040]/30 bg-[#f0c040]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#f7d56a]">
              <Sparkles className="h-3 w-3" />
              {isAiMode ? 'AI Gemini trực tiếp' : 'Đọc miễn phí · Nhập vai tương tác'}
            </span>
            <h1 className="font-display mt-1 truncate text-xl font-bold text-white">
              {story.title}
            </h1>
            <p className="text-xs text-[#9a94ad]">
              Nhân vật của bạn: <strong className="text-[#ebe7df]">{story.protagonist}</strong>
            </p>
          </div>
        </div>

        {/* Transcript of chapters & choices */}
        <div className="mt-8 space-y-8">
          {session.transcript.map((entry) => (
            <section key={entry.id} className="animate-turn">
              {/* Player chosen action card */}
              {entry.playerChoiceText && (
                <div className="mb-6 rounded-xl border border-[#f0c040]/25 bg-[#191624] px-4 py-3">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#f0c040]">
                    <span>{entry.isCustomInput ? 'Hành động bạn tự viết' : 'Lựa chọn của bạn'}</span>
                    {entry.statDeltas && (
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(entry.statDeltas).map(([key, delta]) => {
                          if (!delta) return null
                          const def = story.stats.find((s) => s.key === key)
                          if (!def) return null
                          return (
                            <span
                              key={key}
                              className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                                delta > 0
                                  ? 'bg-[#40d888]/15 text-[#6ee7a8]'
                                  : 'bg-red-500/15 text-red-300'
                              }`}
                            >
                              {delta > 0 ? `+${delta}` : delta} {def.label}
                            </span>
                          )
                        })}
                      </div>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#f5f1e8]">
                    “{entry.playerChoiceText}”
                  </p>
                </div>
              )}

              {/* Chapter divider */}
              <div className="mb-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-white/[0.08]" />
                <div className="text-center">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f0c040]">
                    <Sparkles className="h-3 w-3" />
                    CHƯƠNG {entry.chapter} · {entry.chapterTitle}
                  </div>
                  {entry.location && (
                    <div className="mt-0.5 text-[11px] text-[#8b859e]">{entry.location}</div>
                  )}
                </div>
                <div className="h-px flex-1 bg-white/[0.08]" />
              </div>

              {/* Prose paragraphs */}
              <div className="space-y-4">
                {entry.customReaction && (
                  <ProseText
                    text={entry.customReaction}
                    className={`${FONT_SIZE_CLASS[settings.fontSize]} border-l-2 border-[#f0c040]/45 pl-3.5 text-[#ded8ea]`}
                  />
                )}
                {entry.paragraphs.map((paragraph, idx) => (
                  <ProseText
                    key={idx}
                    text={paragraph}
                    className={FONT_SIZE_CLASS[settings.fontSize]}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Loading indicator for live AI mode */}
        {isGenerating && (
          <div className="mt-8 flex items-center gap-3 rounded-xl border border-[#f0c040]/25 bg-[#161321] p-4 text-sm text-[#f7d56a]">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>AI đang dệt tiếp diễn biến theo lựa chọn của bạn…</span>
          </div>
        )}

        {/* Error banner */}
        {errorMsg && (
          <div className="mt-6 rounded-xl border border-red-500/35 bg-red-500/10 p-4 text-xs leading-relaxed text-red-200">
            <p>{errorMsg}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenAiSettings}
                className="rounded-lg bg-white/10 px-3 py-1.5 font-semibold text-white hover:bg-white/20"
              >
                Kiểm tra API Key
              </button>
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null)
                  onUpdateSession({ ...session, mode: 'interactive' })
                }}
                className="rounded-lg bg-[#f0c040]/20 px-3 py-1.5 font-semibold text-[#f7d56a] hover:bg-[#f0c040]/30"
              >
                Chuyển sang chế độ Tương tác Offline
              </button>
            </div>
          </div>
        )}

        {/* Ending Card OR Choice Panel */}
        {lastTurn?.ending && !isAiMode ? (
          <div className="animate-turn mt-10 overflow-hidden rounded-2xl border border-[#f0c040]/35 bg-gradient-to-b from-[#1a1626] to-[#12101a] p-6 shadow-[0_20px_50px_rgba(240,192,64,0.12)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f0c040]/15 px-3 py-1 text-xs font-bold text-[#f0c040]">
                <Trophy className="h-3.5 w-3.5" />
                {lastTurn.ending.code}
              </span>
              <span className="text-xs text-[#9a94ad]">
                Đã mở {unlockedEndingIds.length}/{story.totalEndings} kết cục
              </span>
            </div>

            <h2 className="font-display mt-3 text-2xl font-extrabold text-white">
              {lastTurn.ending.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#e6d5a3]">{lastTurn.ending.subtitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#b6b0c7]">
              {lastTurn.ending.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleUndoTurn}
                className="flex items-center gap-1.5 rounded-xl bg-[#f0c040] px-4 py-2.5 text-xs font-bold text-[#141006] hover:bg-[#f7d164]"
              >
                <Undo2 className="h-4 w-4" />
                Quay lại chọn nhánh khác
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-[#f5f1e8] hover:bg-white/[0.1]"
              >
                <RotateCcw className="h-4 w-4" />
                Đọc lại từ đầu
              </button>
              <button
                type="button"
                onClick={handleExportTxt}
                className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-[#f5f1e8] hover:bg-white/[0.1]"
              >
                <Download className="h-4 w-4" />
                Tải truyện (.txt)
              </button>
            </div>

            {otherStory && (
              <div className="mt-5 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => onSwitchStory(otherStory)}
                  className="text-xs font-semibold text-[#f0c040] hover:underline"
                >
                  Thử nhập vai truyện còn lại: {otherStory.title} ({otherStory.genre}) →
                </button>
              </div>
            )}
          </div>
        ) : (
          !isGenerating && (
            <div className="mt-10">
              {/* Header row matching screenshot: HƯỚNG ĐI TIẾP THEO | Chọn hoặc tự viết */}
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#9a94ad]">
                  HƯỚNG ĐI TIẾP THEO
                </span>
                <span className="text-xs text-[#7c7591]">Chọn hoặc tự viết</span>
              </div>

              <div className="space-y-2.5">
                {isAiMode
                  ? (session.aiSuggestedChoices ?? []).map((text, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => void commitAiTurn(text, false)}
                        className="group flex w-full items-start gap-3.5 rounded-xl border border-white/[0.1] bg-[#161420] px-4 py-3.5 text-left transition-all hover:border-[#f0c040]/60 hover:bg-[#1c1929]"
                      >
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#f0c040]/40 bg-[#f0c040]/10 text-xs font-bold text-[#f0c040] transition-colors group-hover:bg-[#f0c040] group-hover:!text-[#0d0c12]">
                          {idx + 1}
                        </span>
                        <span className="text-sm leading-relaxed text-[#ece8e1]">{text}</span>
                      </button>
                    ))
                  : currentNode.choices.map((choice, idx) => {
                      const unlocked = isChoiceUnlocked(choice, session.stats)
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          disabled={!unlocked}
                          onClick={() => handleSelectChoice(choice)}
                          className={`group flex w-full items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all ${
                            !unlocked
                              ? 'cursor-not-allowed border-white/[0.06] bg-[#12101a] opacity-60'
                              : choice.highlight
                                ? 'border-[#f0c040]/45 bg-[#191624] hover:border-[#f0c040] hover:bg-[#201c2f]'
                                : 'border-white/[0.1] bg-[#161420] hover:border-[#f0c040]/60 hover:bg-[#1c1929]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                              !unlocked
                                ? 'border-white/10 bg-white/[0.04] text-[#7c7591]'
                                : 'border-[#f0c040]/40 bg-[#f0c040]/10 text-[#f0c040] group-hover:bg-[#f0c040] group-hover:!text-[#0d0c12]'
                            }`}
                          >
                            {unlocked ? idx + 1 : <Lock className="h-3.5 w-3.5" />}
                          </span>
                          <div className="flex-1">
                            <div className="text-sm leading-relaxed text-[#ece8e1]">
                              {choice.text}
                            </div>
                            {!unlocked && choice.lockedHint && (
                              <div className="mt-1 text-[11px] text-[#f0c040]/80">
                                {choice.lockedHint}
                              </div>
                            )}
                          </div>
                        </button>
                      )
                    })}

                {/* 4th button: Custom free-text composer matching truyennhapvai.com */}
                {!composerOpen ? (
                  <button
                    type="button"
                    onClick={() => setComposerOpen(true)}
                    className="flex w-full items-center gap-3 rounded-xl border border-dashed border-white/[0.15] bg-[#13111c] px-4 py-3.5 text-left text-sm text-[#9a94ad] transition-colors hover:border-[#f0c040]/50 hover:text-[#e6e1d9]"
                  >
                    <Edit3 className="h-4 w-4 text-[#9a94ad]" />
                    <span>Tự viết diễn biến hoặc lời thoại…</span>
                  </button>
                ) : (
                  <div className="animate-turn rounded-xl border border-[#f0c040]/45 bg-[#161420] p-3.5">
                    <textarea
                      ref={textareaRef}
                      rows={3}
                      maxLength={500}
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          handleSubmitCustom()
                        }
                      }}
                      placeholder="Viết hành động hoặc lời thoại của bạn…"
                      className="w-full resize-none bg-transparent text-sm leading-relaxed text-[#f5f1e8] placeholder-[#6e6880] focus:outline-none"
                    />
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5">
                      <span className="text-[11px] text-[#7c7591]">
                        {customText.length}/500 · Enter gửi · Shift+Enter xuống dòng
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setComposerOpen(false)
                            setCustomText('')
                          }}
                          className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#9a94ad] hover:bg-white/[0.06] hover:text-white"
                        >
                          Huỷ
                        </button>
                        <button
                          type="button"
                          disabled={!customText.trim()}
                          onClick={handleSubmitCustom}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#f0c040] px-3.5 py-1.5 text-xs font-bold text-[#141006] transition-colors hover:bg-[#f7d164] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Send className="h-3.5 w-3.5" />
                          Gửi
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        )}

        <div ref={bottomRef} className="h-6" />
      </main>
    </div>
  )
}
