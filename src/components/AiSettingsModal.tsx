import { CheckCircle2, KeyRound, ShieldCheck, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import type { ReaderSettings } from '../types/story'

interface AiSettingsModalProps {
  settings: ReaderSettings
  onSave: (next: ReaderSettings) => void
  onClose: () => void
}

export function AiSettingsModal({ settings, onSave, onClose }: AiSettingsModalProps) {
  const [apiKey, setApiKey] = useState(settings.geminiApiKey)
  const [model, setModel] = useState(settings.geminiModel)

  const handleSave = () => {
    onSave({
      ...settings,
      geminiApiKey: apiKey.trim(),
      geminiModel: model,
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-turn relative w-full max-w-md rounded-2xl border border-white/[0.1] bg-[#14121d] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng cài đặt AI"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#9a94ad] hover:bg-white/[0.06] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0c040]/15 text-[#f0c040]">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-[#f5f1e8]">
              Chế độ AI Gemini (Tùy chọn)
            </h3>
            <p className="text-xs text-[#9a94ad]">
              Mở rộng diễn biến vô hạn bằng API Key của riêng bạn
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-white/[0.07] bg-[#1a1726] p-3.5 text-xs leading-relaxed text-[#b6b0c7]">
          Bạn <strong className="text-[#f5f1e8]">không cần API Key</strong> để đọc trọn vẹn cả 10 truyện tương tác 15 chương (60 kết cục Vui & Buồn, chọn sai bị trừ chỉ số & hỗ trợ tự nhập thoại). Nếu muốn AI viết tiếp diễn biến tự do không giới hạn, hãy dán Google Gemini API Key bên dưới.
        </div>

        <div className="mt-4 space-y-3.5">
          <div>
            <label htmlFor="gemini-key" className="block text-xs font-semibold text-[#c9c3d8]">
              Google Gemini API Key
            </label>
            <input
              id="gemini-key"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0e0d15] px-3.5 py-2.5 text-sm text-[#f5f1e8] placeholder-[#68627a] focus:border-[#f0c040] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="gemini-model" className="block text-xs font-semibold text-[#c9c3d8]">
              Model Gemini
            </label>
            <select
              id="gemini-model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0e0d15] px-3.5 py-2.5 text-sm text-[#f5f1e8] focus:border-[#f0c040] focus:outline-none"
            >
              <option value="gemini-2.5-flash">gemini-2.5-flash (Nhanh, mượt)</option>
              <option value="gemini-2.5-pro">gemini-2.5-pro (Văn phong sâu sắc)</option>
            </select>
          </div>
        </div>

        <div className="mt-3.5 flex items-center gap-2 text-[11px] text-[#8b859e]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#40d888]" />
          <span>Key chỉ lưu cục bộ trong trình duyệt (localStorage), không gửi về máy chủ trung gian.</span>
        </div>

        <div className="mt-5 flex items-center gap-2.5">
          {settings.geminiApiKey && (
            <button
              type="button"
              onClick={() => {
                setApiKey('')
                onSave({ ...settings, geminiApiKey: '' })
                onClose()
              }}
              className="flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-500/20"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Xóa key
            </button>
          )}
          <button
            type="button"
            onClick={handleSave}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#f0c040] px-4 py-2.5 text-sm font-bold text-[#141006] transition-colors hover:bg-[#f7d164]"
          >
            <CheckCircle2 className="h-4 w-4" />
            Lưu cấu hình
          </button>
        </div>
      </div>
    </div>
  )
}
