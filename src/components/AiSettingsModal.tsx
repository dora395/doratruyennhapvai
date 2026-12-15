import { BellRing, CheckCircle2, KeyRound, Send, ShieldCheck, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import {
  getConfiguredDiscordWebhook,
  isValidDiscordWebhookUrl,
  notifyDiscordAuthEvent,
  saveDiscordWebhookUrl,
} from '../lib/discordWebhook'
import type { ReaderSettings } from '../types/story'

interface AiSettingsModalProps {
  settings: ReaderSettings
  onSave: (next: ReaderSettings) => void
  onClose: () => void
}

export function AiSettingsModal({ settings, onSave, onClose }: AiSettingsModalProps) {
  const [tab, setTab] = useState<'webhook' | 'ai'>('webhook')
  const [apiKey, setApiKey] = useState(settings.geminiApiKey)
  const [model, setModel] = useState(settings.geminiModel)
  const [webhookUrl, setWebhookUrl] = useState(() => getConfiguredDiscordWebhook())
  const [testStatus, setTestStatus] = useState<{ ok: boolean; msg: string } | null>(null)
  const [testing, setTesting] = useState(false)

  const handleSave = () => {
    saveDiscordWebhookUrl(webhookUrl)
    onSave({
      ...settings,
      geminiApiKey: apiKey.trim(),
      geminiModel: model,
    })
    onClose()
  }

  const handleTestWebhook = async () => {
    setTestStatus(null)
    if (!isValidDiscordWebhookUrl(webhookUrl)) {
      setTestStatus({
        ok: false,
        msg: 'Link phải có dạng https://discord.com/api/webhooks/...',
      })
      return
    }
    setTesting(true)
    const res = await notifyDiscordAuthEvent({
      event: 'login',
      webhookOverride: webhookUrl,
      user: {
        id: 'u_test',
        username: 'test_admin',
        displayName: 'Kiểm tra kết nối',
        email: 'test@doratruyennhapvai.local',
        createdAt: Date.now(),
        lastLoginAt: Date.now(),
      },
    })
    setTesting(false)
    if (res.sent) {
      saveDiscordWebhookUrl(webhookUrl)
      setTestStatus({ ok: true, msg: 'Đã gửi thử thông báo thành công về Discord của bạn!' })
    } else {
      setTestStatus({ ok: false, msg: res.reason ?? 'Gửi thất bại.' })
    }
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
          aria-label="Đóng cài đặt"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#9a94ad] hover:bg-white/[0.06] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <h3 className="font-display pr-8 text-lg font-bold text-[#f5f1e8]">
          Cài đặt hệ thống
        </h3>

        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl border border-white/[0.08] bg-[#0e0d15] p-1">
          <button
            type="button"
            onClick={() => setTab('webhook')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-colors ${
              tab === 'webhook'
                ? 'bg-[#f0c040] text-[#141006]'
                : 'text-[#9a94ad] hover:text-[#f2efe9]'
            }`}
          >
            <BellRing className="h-3.5 w-3.5" />
            Discord Webhook
          </button>
          <button
            type="button"
            onClick={() => setTab('ai')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-colors ${
              tab === 'ai'
                ? 'bg-[#f0c040] text-[#141006]'
                : 'text-[#9a94ad] hover:text-[#f2efe9]'
            }`}
          >
            <KeyRound className="h-3.5 w-3.5" />
            AI Gemini
          </button>
        </div>

        {tab === 'webhook' ? (
          <div className="mt-4 space-y-3.5">
            <div className="rounded-xl border border-white/[0.07] bg-[#1a1726] p-3.5 text-xs leading-relaxed text-[#b6b0c7]">
              Dán link <strong className="text-[#f5f1e8]">Discord Webhook</strong> của bạn vào đây để tự động nhận thông báo mỗi khi có tài khoản đăng ký hoặc đăng nhập (gồm tên hiển thị, tên đăng nhập, email, thiết bị, thời gian — không gửi mật khẩu).
            </div>

            <div>
              <label htmlFor="discord-wh" className="block text-xs font-semibold text-[#c9c3d8]">
                Discord Webhook URL
              </label>
              <input
                id="discord-wh"
                type="url"
                value={webhookUrl}
                onChange={(e) => {
                  setWebhookUrl(e.target.value)
                  setTestStatus(null)
                }}
                placeholder="https://discord.com/api/webhooks/..."
                className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0e0d15] px-3.5 py-2.5 text-sm text-[#f5f1e8] placeholder-[#68627a] focus:border-[#f0c040] focus:outline-none"
              />
            </div>

            {testStatus && (
              <p
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  testStatus.ok
                    ? 'bg-[#40d888]/15 text-[#7beeb0]'
                    : 'bg-[#e84050]/15 text-[#ff8a96]'
                }`}
              >
                {testStatus.msg}
              </p>
            )}

            <button
              type="button"
              disabled={testing || !webhookUrl.trim()}
              onClick={() => void handleTestWebhook()}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#f0c040]/40 bg-[#f0c040]/12 px-4 py-2 text-xs font-bold text-[#f7d56a] hover:bg-[#f0c040]/20 disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
              {testing ? 'Đang gửi thử…' : 'Gửi thử thông báo về Discord'}
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-3.5">
            <div className="rounded-xl border border-white/[0.07] bg-[#1a1726] p-3.5 text-xs leading-relaxed text-[#b6b0c7]">
              Bạn <strong className="text-[#f5f1e8]">không cần API Key</strong> để đọc trọn vẹn cả 10 truyện tương tác 15 chương (60 kết cục Vui & Buồn). Nếu muốn AI viết tiếp diễn biến tự do không giới hạn, hãy dán Google Gemini API Key bên dưới.
            </div>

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
        )}

        <div className="mt-4 flex items-center gap-2 text-[11px] text-[#8b859e]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#40d888]" />
          <span>Cấu hình lưu cục bộ trên trình duyệt của bạn.</span>
        </div>

        <div className="mt-5 flex items-center gap-2.5">
          {tab === 'ai' && settings.geminiApiKey && (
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
