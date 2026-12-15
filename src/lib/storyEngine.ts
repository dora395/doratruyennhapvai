import type {
  EndingInfo,
  PlayMode,
  ReadingStyle,
  SavedSession,
  StatCollapseEnding,
  StoryChoice,
  StoryDefinition,
  StoryNode,
  TranscriptEntry,
} from '../types/story'

export const STAT_DANGER_THRESHOLD = 25
export const DEFAULT_COLLAPSE_THRESHOLD = 15

export function createInitialStats(story: StoryDefinition): Record<string, number> {
  const stats: Record<string, number> = {}
  for (const def of story.stats) {
    stats[def.key] = def.initial
  }
  return stats
}

export function applyStatDeltas(
  story: StoryDefinition,
  current: Record<string, number>,
  deltas?: Record<string, number>,
): Record<string, number> {
  if (!deltas) return current
  const next = { ...current }
  for (const def of story.stats) {
    const delta = deltas[def.key]
    if (typeof delta === 'number' && delta !== 0) {
      const value = (next[def.key] ?? def.initial) + delta
      next[def.key] = Math.max(def.min, Math.min(def.max, value))
    }
  }
  return next
}

export function hasNegativeDelta(deltas?: Record<string, number>): boolean {
  if (!deltas) return false
  return Object.values(deltas).some((v) => typeof v === 'number' && v < 0)
}

/**
 * Checks if any of the 3 stat bars dropped below its collapse threshold (default <= 15)
 * after a wrong/risky decision, triggering an immediate bespoke Sad/Bad Ending!
 */
export function checkStatCollapse(
  story: StoryDefinition,
  stats: Record<string, number>,
  deltas?: Record<string, number>,
): { collapse: StatCollapseEnding; statLabel: string } | null {
  if (!story.statCollapseEndings || story.statCollapseEndings.length === 0) return null
  if (!hasNegativeDelta(deltas)) return null

  // Prioritize stats that actually decreased on this turn
  for (const collapse of story.statCollapseEndings) {
    const delta = deltas?.[collapse.statKey] ?? 0
    const threshold = collapse.threshold ?? DEFAULT_COLLAPSE_THRESHOLD
    const currentValue = stats[collapse.statKey] ?? 100
    if (delta < 0 && currentValue <= threshold) {
      const def = story.stats.find((s) => s.key === collapse.statKey)
      return {
        collapse,
        statLabel: def?.label ?? collapse.statKey,
      }
    }
  }
  return null
}

/**
 * Returns every distinct ending in a story (both normal ending nodes and stat-collapse sad endings)
 */
export function getAllStoryEndings(story: StoryDefinition): EndingInfo[] {
  const map = new Map<string, EndingInfo>()
  for (const node of Object.values(story.nodes)) {
    if (node.ending) {
      map.set(node.ending.id, node.ending)
    }
  }
  for (const collapse of story.statCollapseEndings ?? []) {
    if (!map.has(collapse.ending.id)) {
      map.set(collapse.ending.id, collapse.ending)
    }
  }
  return Array.from(map.values())
}

export function isChoiceUnlocked(choice: StoryChoice, stats: Record<string, number>): boolean {
  if (!choice.requires) return true
  const val = stats[choice.requires.stat] ?? 0
  if (typeof choice.requires.min === 'number' && val < choice.requires.min) return false
  if (typeof choice.requires.max === 'number' && val > choice.requires.max) return false
  return true
}

export function getNodeParagraphs(node: StoryNode, style: ReadingStyle): string[] {
  return style === 'brief' && node.briefParagraphs.length > 0
    ? node.briefParagraphs
    : node.paragraphs
}

export function createNewSession(
  story: StoryDefinition,
  style: ReadingStyle,
  mode: PlayMode,
): SavedSession {
  const startNode = story.nodes[story.startNodeId]
  const stats = createInitialStats(story)
  const firstEntry: TranscriptEntry = {
    id: `turn-1-${Date.now()}`,
    turn: 1,
    chapter: startNode.chapter,
    chapterTitle: startNode.chapterTitle,
    location: startNode.location,
    paragraphs: getNodeParagraphs(startNode, style),
    nodeId: startNode.id,
  }

  return {
    storyId: story.id,
    style,
    mode,
    currentNodeId: startNode.id,
    stats,
    transcript: [firstEntry],
    aiSuggestedChoices:
      mode === 'gemini-ai' ? startNode.choices.map((c) => c.text) : undefined,
    updatedAt: Date.now(),
    isCompleted: false,
  }
}

function normalizeVi(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
}

/**
 * Resolves free-text custom player action in offline interactive mode:
 * matches intent/keywords against the current node's customReactions or
 * falls back gracefully while weaving the user's exact words into the scene.
 */
export function resolveCustomActionOffline(
  story: StoryDefinition,
  currentNode: StoryNode,
  rawInput: string,
  stats: Record<string, number>,
): {
  nextNode: StoryNode
  reactionParagraph: string
  effects?: Record<string, number>
} {
  const normalized = normalizeVi(rawInput)
  if (currentNode.customReactions) {
    for (const rule of currentNode.customReactions) {
      if (rule.keywords.some((kw) => normalized.includes(normalizeVi(kw)))) {
        const target = story.nodes[rule.targetNodeId]
        if (target) {
          return {
            nextNode: target,
            reactionParagraph: rule.response,
            effects: rule.effects,
          }
        }
      }
    }
  }

  const unlockedChoices = currentNode.choices.filter((c) => isChoiceUnlocked(c, stats))
  const fallbackTargetId =
    currentNode.defaultCustomTargetNodeId ??
    unlockedChoices[0]?.nextNodeId ??
    currentNode.choices[0]?.nextNodeId

  const nextNode = story.nodes[fallbackTargetId] ?? currentNode
  const cleanQuote = rawInput.trim().replace(/^["“]+|["”]+$/g, '')
  const reactionParagraph =
    currentNode.defaultCustomReaction ??
    `Hành động bất ngờ của bạn — “${cleanQuote}” — khiến bầu không khí thoáng chốc chững lại, xoay chuyển cục diện theo một nhịp điệu không ai ngờ tới.`

  return {
    nextNode,
    reactionParagraph,
    effects: unlockedChoices[0]?.effects,
  }
}

export function exportSessionToText(story: StoryDefinition, session: SavedSession): string {
  const header = [
    `══════════════════════════════════════════════`,
    `${story.title.toUpperCase()}`,
    `Thể loại: ${story.genre} | Nhân vật chính: ${story.protagonist}`,
    `Dora Truyện Nhập Vai — Bản lưu hành trình của bạn`,
    `══════════════════════════════════════════════`,
    '',
  ]

  const body = session.transcript.flatMap((entry) => {
    const lines: string[] = []
    if (entry.playerChoiceText) {
      lines.push(`▸ Lựa chọn của bạn: ${entry.playerChoiceText}`)
      lines.push('')
    }
    lines.push(`--- CHƯƠNG ${entry.chapter}: ${entry.chapterTitle} ---`)
    if (entry.location) {
      lines.push(`[${entry.location}]`)
    }
    lines.push('')
    if (entry.customReaction) {
      lines.push(entry.customReaction)
      lines.push('')
    }
    for (const p of entry.paragraphs) {
      lines.push(p)
      lines.push('')
    }
    if (entry.ending) {
      lines.push(`★ KẾT CỤC [${entry.ending.code}]: ${entry.ending.title}`)
      lines.push(entry.ending.summary)
      lines.push('')
    }
    return lines
  })

  return [...header, ...body].join('\n')
}
