import { AlertCircle, Eye, EyeOff, KeyRound, Lightbulb, Lock, Unlock } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'

const REQUIRED_PASS = '395'
const PASS_HINT = 'tôi bị lợi dụng'

interface PasswordGateProps {
  onUnlock: () => void
}

export function PasswordGate({ onUnlock }: PasswordGateProps) {
  const [value, setValue] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [shake, setShake] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (value.trim() === REQUIRED_PASS) {
      setError(null)
      onUnlock()
      return
    }

    setError('Mật khẩu không chính xác. Vui lòng thử lại.')
    setShake(true)
    window.setTimeout(() => setShake(false), 450)
    inputRef.current?.select()
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0d0c12] px-4 py-10">
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 45% at 50% 25%, rgba(240, 192, 64, 0.11), transparent 70%), radial-gradient(ellipse 50% 40% at 20% 80%, rgba(176, 136, 240, 0.08), transparent 65%), radial-gradient(ellipse 50% 40% at 85% 75%, rgba(232, 96, 128, 0.08), transparent 65%)',
        }}
      />

      <div
        className={`animate-turn relative z-10 w-full max-w-md rounded-2xl border border-[#f0c040]/25 bg-[#14121d]/95 p-7 shadow-[0_28px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-8 ${
          shake ? 'animate-shake' : ''
        }`}
      >
        {/* Top gold hairline accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#f0c040]/70 to-transparent"
        />

        {/* Emblem & Brand */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#f0c040]/35 bg-[#1c1828] shadow-[0_0_32px_rgba(240,192,64,0.18)]">
            <Lock className="h-6 w-6 text-[#f0c040]" />
          </div>

          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f0c040]">
            Khu vực giới hạn truy cập
          </p>
          <h1 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#f7f4ee]">
            Dora <span className="text-[#f0c040]">Truyện Nhập Vai</span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#a6a0b8]">
            Nhập mật khẩu để mở khóa tủ truyện tương tác và bắt đầu đọc.
          </p>
        </div>

        {/* Password form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="gate-password"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#c9c3d8]"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#f0c040]" />
              Mật khẩu truy cập
            </label>
            <div className="relative">
              <input
                ref={inputRef}
                id="gate-password"
                type={showPassword ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="off"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value)
                  if (error) setError(null)
                }}
                placeholder="Nhập mật khẩu…"
                className={`w-full rounded-xl border bg-[#0d0c13] py-3 pl-4 pr-11 text-base tracking-widest text-[#f7f4ee] placeholder:tracking-normal placeholder:text-[#665f7a] focus:outline-none ${
                  error
                    ? 'border-[#e84050]/70 focus:border-[#e84050]'
                    : 'border-white/[0.12] focus:border-[#f0c040]/75'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#8d86a3] transition-colors hover:bg-white/[0.06] hover:text-[#f2efe9]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {error && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#ff7a88]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {error}
              </p>
            )}
          </div>

          {/* Hint box */}
          <div className="rounded-xl border border-[#f0c040]/20 bg-[#1a1626] px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#f0c040]">
              <Lightbulb className="h-3.5 w-3.5 shrink-0" />
              <span>Gợi ý mật khẩu</span>
            </div>
            <p className="mt-1 text-sm font-medium text-[#ece7de]">{PASS_HINT}</p>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f0c040] px-5 py-3.5 text-sm font-bold text-[#141006] shadow-[0_10px_30px_rgba(240,192,64,0.28)] transition-all hover:bg-[#f7d164] active:scale-[0.99]"
          >
            <Unlock className="h-4 w-4" />
            Mở khóa vào đọc
          </button>
        </form>
      </div>
    </div>
  )
}
