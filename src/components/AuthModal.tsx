import {
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  LogIn,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
  X,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { loginAccount, registerAccount, type AuthUser } from '../lib/auth'
import { notifyDiscordAuthEvent } from '../lib/discordWebhook'

interface AuthModalProps {
  initialMode?: 'login' | 'register'
  reasonMessage?: string
  onSuccess: (user: AuthUser) => void
  onClose: () => void
}

export function AuthModal({
  initialMode = 'login',
  reasonMessage,
  onSuccess,
  onClose,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode)
  const [displayName, setDisplayName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const switchMode = (next: 'login' | 'register') => {
    setMode(next)
    setError(null)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (mode === 'register') {
      if (password !== confirmPassword) {
        setError('Mật khẩu xác nhận không khớp.')
        return
      }
      setSubmitting(true)
      const res = await registerAccount({ displayName, username, email, password })
      if (!res.ok) {
        setError(res.error)
        setSubmitting(false)
        return
      }
      // Fire-and-forget safe metadata notification to Discord Webhook (never blocks login UX)
      void notifyDiscordAuthEvent({ event: 'register', user: res.user })
      setSubmitting(false)
      onSuccess(res.user)
      return
    }

    setSubmitting(true)
    const res = await loginAccount({ identifier, password })
    if (!res.ok) {
      setError(res.error)
      setSubmitting(false)
      return
    }
    void notifyDiscordAuthEvent({ event: 'login', user: res.user })
    setSubmitting(false)
    onSuccess(res.user)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-turn relative w-full max-w-md rounded-t-2xl border border-[#f0c040]/25 bg-[#14121d] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.8)] sm:rounded-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#f0c040]/65 to-transparent"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng bảng đăng nhập"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#9a94ad] transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-8">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#f0c040]">
            Dora Truyện Nhập Vai
          </p>
          <h2 className="font-display mt-1 text-2xl font-extrabold text-[#f7f4ee]">
            {mode === 'login' ? 'Đăng nhập tài khoản' : 'Đăng ký tài khoản'}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#a6a0b8]">
            {reasonMessage ??
              (mode === 'login'
                ? 'Đăng nhập để mở khóa toàn bộ 10 bộ truyện và lưu hành trình đọc của bạn.'
                : 'Tạo tài khoản mới chỉ mất 10 giây để bắt đầu nhập vai và mở khóa 60 kết cục.')}
          </p>
        </div>

        {/* Mode switch tabs */}
        <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl border border-white/[0.08] bg-[#0e0d15] p-1">
          <button
            type="button"
            onClick={() => switchMode('login')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-colors ${
              mode === 'login'
                ? 'bg-[#f0c040] text-[#141006]'
                : 'text-[#9a94ad] hover:text-[#f2efe9]'
            }`}
          >
            <LogIn className="h-3.5 w-3.5" />
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => switchMode('register')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-colors ${
              mode === 'register'
                ? 'bg-[#f0c040] text-[#141006]'
                : 'text-[#9a94ad] hover:text-[#f2efe9]'
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" />
            Đăng ký mới
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="mt-5 space-y-3.5">
          {mode === 'register' ? (
            <>
              <div>
                <label htmlFor="reg-name" className="block text-xs font-semibold text-[#c9c3d8]">
                  Tên hiển thị
                </label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#736c87]" />
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Ví dụ: Dora, Minh Anh…"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#0e0d15] py-2.5 pl-10 pr-3.5 text-sm text-[#f5f1e8] placeholder-[#68627a] focus:border-[#f0c040] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-user" className="block text-xs font-semibold text-[#c9c3d8]">
                  Tên đăng nhập
                </label>
                <input
                  id="reg-user"
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="vd: dora395 (chữ thường, số, không dấu)"
                  className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0e0d15] px-3.5 py-2.5 text-sm text-[#f5f1e8] placeholder-[#68627a] focus:border-[#f0c040] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-xs font-semibold text-[#c9c3d8]">
                  Email <span className="font-normal text-[#7c7591]">(tùy chọn)</span>
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#736c87]" />
                  <input
                    id="reg-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ban@example.com"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#0e0d15] py-2.5 pl-10 pr-3.5 text-sm text-[#f5f1e8] placeholder-[#68627a] focus:border-[#f0c040] focus:outline-none"
                  />
                </div>
              </div>
            </>
          ) : (
            <div>
              <label htmlFor="login-id" className="block text-xs font-semibold text-[#c9c3d8]">
                Tên đăng nhập hoặc Email
              </label>
              <div className="relative mt-1.5">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#736c87]" />
                <input
                  id="login-id"
                  type="text"
                  required
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Nhập tên đăng nhập hoặc email…"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0e0d15] py-2.5 pl-10 pr-3.5 text-sm text-[#f5f1e8] placeholder-[#68627a] focus:border-[#f0c040] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="auth-pass" className="block text-xs font-semibold text-[#c9c3d8]">
              Mật khẩu
            </label>
            <div className="relative mt-1.5">
              <input
                id="auth-pass"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === 'register' ? 'Tối thiểu 6 ký tự' : 'Nhập mật khẩu…'}
                className="w-full rounded-xl border border-white/[0.1] bg-[#0e0d15] py-2.5 pl-3.5 pr-10 text-sm text-[#f5f1e8] placeholder-[#68627a] focus:border-[#f0c040] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#8d86a3] hover:text-white"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label htmlFor="reg-confirm" className="block text-xs font-semibold text-[#c9c3d8]">
                Nhập lại mật khẩu
              </label>
              <input
                id="reg-confirm"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Nhập lại mật khẩu…"
                className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0e0d15] px-3.5 py-2.5 text-sm text-[#f5f1e8] placeholder-[#68627a] focus:border-[#f0c040] focus:outline-none"
              />
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-[#e84050]/40 bg-[#e84050]/10 px-3.5 py-2.5 text-xs font-medium text-[#ff8a96]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#f0c040] px-5 py-3 text-sm font-bold text-[#141006] shadow-[0_8px_28px_rgba(240,192,64,0.28)] transition-all hover:bg-[#f7d164] disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : mode === 'login' ? (
              <LogIn className="h-4 w-4" />
            ) : (
              <UserPlus className="h-4 w-4" />
            )}
            {mode === 'login' ? 'Đăng nhập để đọc truyện' : 'Tạo tài khoản & vào đọc'}
          </button>

          <div className="flex items-center gap-2 pt-1 text-[11px] text-[#847d99]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#40d888]" />
            <span>Mật khẩu được mã hóa SHA-256 cục bộ và không gửi dạng chữ thường qua mạng.</span>
          </div>
        </form>
      </div>
    </div>
  )
}
