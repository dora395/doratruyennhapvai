import type { StoryDefinition } from '../../types/story'
import { anMangDemMuaPhoCo } from './anMangDemMuaPhoCo'
import { hauCungPhongVan } from './hauCungPhongVan'
import { hopDongHonNhan } from './hopDongHonNhan'
import { kiemDaoDocTon } from './kiemDaoDocTon'
import { rungThiengNuocDoc } from './rungThiengNuocDoc'

export const STORIES: StoryDefinition[] = [
  hopDongHonNhan,
  rungThiengNuocDoc,
  kiemDaoDocTon,
  anMangDemMuaPhoCo,
  hauCungPhongVan,
]

export function getStoryById(id: string): StoryDefinition | undefined {
  return STORIES.find((s) => s.id === id || s.slug === id)
}
