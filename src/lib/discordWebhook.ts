import type { AuthUser } from './auth'

const WEBHOOK_STORAGE_KEY = 'dora_tnv_discord_webhook_v1'
const ENV_WEBHOOK_URL = (import.meta.env.VITE_DISCORD_WEBHOOK_URL as string | undefined)?.trim() ?? ''

export function getConfiguredDiscordWebhook(): string {
  try {
    const saved = localStorage.getItem(WEBHOOK_STORAGE_KEY)?.trim()
    if (saved) return saved
  } catch {
    // ignore storage errors
  }
  return ENV_WEBHOOK_URL
}

export function saveDiscordWebhookUrl(url: string): void {
  const trimmed = url.trim()
  if (!trimmed) {
    localStorage.removeItem(WEBHOOK_STORAGE_KEY)
  } else {
    localStorage.setItem(WEBHOOK_STORAGE_KEY, trimmed)
  }
}

export function isValidDiscordWebhookUrl(url: string): boolean {
  return /^https:\/\/(canary\.|ptb\.)?discord(app)?\.com\/api\/webhooks\/\d+\/[A-Za-z0-9_-]+$/.test(
    url.trim(),
  )
}

function formatVietnamTime(timestamp: number): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      dateStyle: 'short',
      timeStyle: 'medium',
      timeZone: 'Asia/Ho_Chi_Minh',
    }).format(new Date(timestamp))
  } catch {
    return new Date(timestamp).toLocaleString('vi-VN')
  }
}

function summarizeDevice(): string {
  const ua = navigator.userAgent
  const os = ua.includes('Windows')
    ? 'Windows'
    : ua.includes('Android')
      ? 'Android'
      : ua.includes('iPhone') || ua.includes('iPad')
        ? 'iOS'
        : ua.includes('Mac OS')
          ? 'macOS'
          : ua.includes('Linux')
            ? 'Linux'
            : 'Khác'

  const browser = ua.includes('Edg/')
    ? 'Edge'
    : ua.includes('Chrome/')
      ? 'Chrome'
      : ua.includes('Firefox/')
        ? 'Firefox'
        : ua.includes('Safari/')
          ? 'Safari'
          : 'Trình duyệt'

  return `${browser} · ${os}`
}

/**
 * Sends a safe account registration / login notification embed to the configured Discord Webhook.
 * Never transmits passwords or secrets — only public account metadata (displayName, username, email, timestamp, device).
 */
export async function notifyDiscordAuthEvent(params: {
  event: 'register' | 'login'
  user: AuthUser
  webhookOverride?: string
}): Promise<{ sent: boolean; reason?: string }> {
  const webhookUrl = (params.webhookOverride ?? getConfiguredDiscordWebhook()).trim()
  if (!webhookUrl) {
    return { sent: false, reason: 'Chưa cấu hình Discord Webhook URL.' }
  }
  if (!isValidDiscordWebhookUrl(webhookUrl)) {
    return { sent: false, reason: 'Discord Webhook URL không hợp lệ.' }
  }

  const isRegister = params.event === 'register'
  const payload = {
    username: 'Dora Truyện Nhập Vai',
    embeds: [
      {
        title: isRegister ? '🆕 Tài khoản mới đăng ký' : '🔑 Tài khoản vừa đăng nhập',
        color: isRegister ? 0x40d888 : 0xf0c040,
        fields: [
          { name: 'Tên hiển thị', value: params.user.displayName, inline: true },
          { name: 'Tên đăng nhập', value: `\`${params.user.username}\``, inline: true },
          {
            name: 'Email',
            value: params.user.email ? `\`${params.user.email}\`` : '_Không cung cấp_',
            inline: true,
          },
          { name: 'Mã tài khoản', value: `\`${params.user.id}\``, inline: true },
          { name: 'Thiết bị', value: summarizeDevice(), inline: true },
          { name: 'Thời gian (VN)', value: formatVietnamTime(Date.now()), inline: true },
        ],
        footer: {
          text: 'Dora Truyện Nhập Vai · Mật khẩu được băm cục bộ SHA-256, không gửi qua mạng',
        },
        timestamp: new Date().toISOString(),
      },
    ],
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) {
      return { sent: false, reason: `Discord trả về mã lỗi ${res.status}.` }
    }
    return { sent: true }
  } catch {
    return { sent: false, reason: 'Không thể gửi yêu cầu tới Discord Webhook.' }
  }
}
