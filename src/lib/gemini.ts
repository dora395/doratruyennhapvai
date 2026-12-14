import type { ReadingStyle, StoryDefinition, TranscriptEntry } from '../types/story'

export interface AiTurnResult {
  chapterTitle: string
  location?: string
  paragraphs: string[]
  choices: string[]
  statDeltas: Record<string, number>
}

/**
 * Optional live Gemini AI continuation when the user provides their own API key in Settings.
 * Falls back cleanly with a clear Vietnamese error message if the key is invalid or offline.
 */
export async function generateGeminiContinuation(params: {
  apiKey: string
  model: string
  story: StoryDefinition
  style: ReadingStyle
  stats: Record<string, number>
  transcript: TranscriptEntry[]
  playerAction: string
}): Promise<AiTurnResult> {
  const { apiKey, model, story, style, stats, transcript, playerAction } = params

  const recentHistory = transcript
    .slice(-5)
    .map((entry) => {
      const choiceLine = entry.playerChoiceText ? `[Người chơi chọn/hành động]: ${entry.playerChoiceText}\n` : ''
      return `${choiceLine}[Chương ${entry.chapter} - ${entry.chapterTitle}]\n${entry.paragraphs.join('\n')}`
    })
    .join('\n\n---\n\n')

  const statSummary = story.stats
    .map((s) => `${s.label} (${s.key}): ${stats[s.key] ?? s.initial}/${s.max}`)
    .join(', ')

  const styleGuide =
    style === 'brief'
      ? 'Phong cách NGẮN GỌN · NHỊP NHANH: viết 2 đến 3 đoạn ngắn (tổng ~140-200 từ), tiết tấu dồn dập, thoại sắc bén.'
      : 'Phong cách VỪA PHẢI · CHI TIẾT: viết 3 đến 4 đoạn giàu cảm xúc và hình ảnh (tổng ~240-340 từ), miêu tả tinh tế ánh mắt, không gian và nội tâm.'

  const systemInstruction = `${story.aiSystemPrompt}

QUY TẮC BẮT BUỘC:
- Viết hoàn toàn bằng tiếng Việt tự nhiên, văn phong tiểu thuyết tương tác cuốn hút, ngôi thứ hai ("bạn") hoặc xen kẽ tên nhân vật chính (${story.protagonist}).
- Lời thoại nhân vật đặt trong ngoặc kép chuẩn “...” hoặc "...".
- ${styleGuide}
- Luôn phản hồi trực tiếp hành động/lời thoại vừa rồi của người chơi một cách logic, kịch tính, có chiều sâu tâm lý.
- Kết thúc bằng 3 lựa chọn hướng đi khác biệt rõ ràng (mỗi lựa chọn 12-26 từ).
- Chỉ trả về JSON hợp lệ theo schema:
{
  "chapterTitle": "Tên ngắn cho tình tiết mới (3-6 từ)",
  "location": "Địa điểm hiện tại (ngắn gọn)",
  "paragraphs": ["Đoạn 1", "Đoạn 2", "Đoạn 3"],
  "choices": ["Lựa chọn 1", "Lựa chọn 2", "Lựa chọn 3"],
  "statDeltas": { "${story.stats[0]?.key ?? 'stat'}": 0 }
}`

  const userPrompt = `Chỉ số hiện tại: ${statSummary}

Diễn biến gần nhất:
${recentHistory}

Hành động / lựa chọn mới của người chơi (${story.protagonist}):
"${playerAction}"

Hãy viết tiếp diễn biến tiếp theo dạng JSON chuẩn.`

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.9,
        responseMimeType: 'application/json',
      },
    }),
  })

  if (!response.ok) {
    const errText = await response.text().catch(() => '')
    throw new Error(
      response.status === 400 || response.status === 403
        ? 'API Key Gemini không hợp lệ hoặc chưa bật quyền truy cập. Kiểm tra lại trong mục Chế độ AI.'
        : `Lỗi gọi Gemini API (${response.status}): ${errText.slice(0, 140)}`,
    )
  }

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> }
    }>
  }

  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text
  if (!rawText) {
    throw new Error('Gemini không trả về nội dung văn bản. Hãy thử lại.')
  }

  const parsed = JSON.parse(rawText) as Partial<AiTurnResult>
  if (!Array.isArray(parsed.paragraphs) || parsed.paragraphs.length === 0) {
    throw new Error('Phản hồi từ AI không đúng định dạng đoạn văn.')
  }

  return {
    chapterTitle: parsed.chapterTitle || 'Diễn biến tiếp theo',
    location: parsed.location,
    paragraphs: parsed.paragraphs.filter((p): p is string => typeof p === 'string' && p.trim().length > 0),
    choices:
      Array.isArray(parsed.choices) && parsed.choices.length >= 2
        ? parsed.choices.slice(0, 3)
        : [
            'Tiến lên đối diện trực tiếp với tình huống trước mắt',
            'Lùi lại quan sát kỹ động thái của đối phương trước khi lên tiếng',
            'Thử một nước đi bất ngờ để giành lại thế chủ động',
          ],
    statDeltas: parsed.statDeltas ?? {},
  }
}
