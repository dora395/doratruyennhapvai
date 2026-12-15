export type ReadingStyle = 'medium' | 'brief'
export type PlayMode = 'interactive' | 'gemini-ai'
export type FontSize = 'sm' | 'md' | 'lg'

export type GenreSlug =
  | 'ngon-tinh'
  | 'kinh-di'
  | 'tu-tien'
  | 'trinh-tham'
  | 'cung-dau'
  | 'hoc-duong'
  | 'xuyen-khong'

export interface StoryStatDefinition {
  key: string
  label: string
  initial: number
  min: number
  max: number
  color: string
}

export interface StoryCharacter {
  name: string
  role: string
  tagline: string
  avatarInitials: string
  accent: string
}

export interface ChoiceCondition {
  stat: string
  min?: number
  max?: number
}

export interface StoryChoice {
  id: string
  text: string
  nextNodeId: string
  highlight?: boolean
  /** Marks a risky / mistake-prone choice that can cause heavy stat penalties */
  isPenaltyTrap?: boolean
  effects?: Record<string, number>
  requires?: ChoiceCondition
  lockedHint?: string
}

export interface EndingInfo {
  id: string
  code: string
  title: string
  subtitle: string
  tier: 'true' | 'good' | 'secret' | 'sad' | 'dark'
  summary: string
}

export interface StatCollapseEnding {
  /** Stat key that triggers this collapse ending when value <= threshold (default 15) */
  statKey: string
  threshold?: number
  chapterTitle: string
  location: string
  paragraphs: string[]
  briefParagraphs: string[]
  ending: EndingInfo
}

export interface StoryNode {
  id: string
  chapter: number
  chapterTitle: string
  location?: string
  /** Rich, detailed literary prose (style === 'medium') */
  paragraphs: string[]
  /** Tighter, faster-paced prose (style === 'brief') */
  briefParagraphs: string[]
  choices: StoryChoice[]
  ending?: EndingInfo
  /** Hints for how custom free-text player input reacts in this scene */
  customReactions?: {
    keywords: string[]
    response: string
    targetNodeId: string
    effects?: Record<string, number>
  }[]
  defaultCustomTargetNodeId?: string
  defaultCustomReaction?: string
}

export interface StoryDefinition {
  id: string
  slug: string
  title: string
  genre: string
  genreSlug: GenreSlug
  subgenres: string[]
  accentColor: string
  glowColor: string
  coverImage: string
  protagonist: string
  protagonistAge: string
  protagonistSummary: string
  readCountDisplay: string
  estimatedMinutes: number
  totalEndings: number
  hook: string
  synopsis: string
  openingTip: string
  characters: StoryCharacter[]
  stats: StoryStatDefinition[]
  startNodeId: string
  nodes: Record<string, StoryNode>
  /** Early sad/bad endings triggered immediately if any of the 3 stat bars drops too low */
  statCollapseEndings?: StatCollapseEnding[]
  aiSystemPrompt: string
}

export interface TranscriptEntry {
  id: string
  turn: number
  chapter: number
  chapterTitle: string
  location?: string
  playerChoiceText?: string
  isCustomInput?: boolean
  customReaction?: string
  paragraphs: string[]
  statDeltas?: Record<string, number>
  /** True when this turn incurred negative stat penalties (wrong/reckless choice) */
  hadPenalty?: boolean
  /** True when this entry was triggered early by a stat bar collapsing to danger threshold */
  triggeredByCollapse?: boolean
  collapsedStatLabel?: string
  nodeId?: string
  ending?: EndingInfo
  isAiGenerated?: boolean
}

export interface SavedSession {
  storyId: string
  style: ReadingStyle
  mode: PlayMode
  currentNodeId: string
  stats: Record<string, number>
  transcript: TranscriptEntry[]
  aiSuggestedChoices?: string[]
  updatedAt: number
  isCompleted: boolean
  endingId?: string
}

export interface ReaderSettings {
  fontSize: FontSize
  showStatsHud: boolean
  geminiApiKey: string
  geminiModel: string
}
