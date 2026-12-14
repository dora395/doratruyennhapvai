import type { StoryDefinition } from '../../types/story'
import { hopDongHonNhan } from './hopDongHonNhan'
import { rungThiengNuocDoc } from './rungThiengNuocDoc'

export const STORIES: StoryDefinition[] = [hopDongHonNhan, rungThiengNuocDoc]

export function getStoryById(id: string): StoryDefinition | undefined {
  return STORIES.find((s) => s.id === id || s.slug === id)
}
