import type { StoryDefinition } from '../../types/story'
import { anMangDemMuaPhoCo } from './anMangDemMuaPhoCo'
import { hauCungPhongVan } from './hauCungPhongVan'
import { hopDongHonNhan } from './hopDongHonNhan'
import { kiemDaoDocTon } from './kiemDaoDocTon'
import { loLemHocDuong } from './loLemHocDuong'
import { rungThiengNuocDoc } from './rungThiengNuocDoc'
import { sanBongTinhYeu } from './sanBongTinhYeu'

export const STORIES: StoryDefinition[] = [
  hopDongHonNhan,
  loLemHocDuong,
  sanBongTinhYeu,
  rungThiengNuocDoc,
  kiemDaoDocTon,
  anMangDemMuaPhoCo,
  hauCungPhongVan,
]

export function getStoryById(id: string): StoryDefinition | undefined {
  return STORIES.find((s) => s.id === id || s.slug === id)
}
