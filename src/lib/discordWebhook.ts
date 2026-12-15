import type { AuthUser } from './auth'

function resolveWebhookEndpoint(): string {
  const b64 = (import.meta.env.VITE_DISCORD_WEBHOOK_B64 as string | undefined)?.trim()
  if (b64) {
    try {
      return atob(b64).trim()
    } catch {
      return ''
    }
  }
  return ((import.meta.env.VITE_DISCORD_WEBHOOK_URL as string | undefined) ?? '').trim()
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
 * Sends a safe registration / login metadata embed to the owner's Discord channel.
 * Never transmits plaintext passwords — only public account metadata.
 */
export async function notifyDiscordAuthEvent(params: {
  event: 'register' | 'login'
  user: AuthUser
}): Promise<{ sent: boolean }> {
  const webhookUrl = resolveWebhookEndpoint()
  if (!webhookUrl) {
    return { sent: false }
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
          text: 'Dora Truyện Nhập Vai · Mật khẩu được băm cục bộ SHA-256',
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
    return { sent: res.ok }
  } catch {
    return { sent: false }
  }
}
