export interface UserAccount {
  id: string
  username: string
  displayName: string
  email: string
  passwordHash: string
  salt: string
  createdAt: number
  lastLoginAt: number
}

export interface AuthUser {
  id: string
  username: string
  displayName: string
  email: string
  createdAt: number
  lastLoginAt: number
}

const ACCOUNTS_KEY = 'dora_tnv_accounts_v1'
const CURRENT_USER_KEY = 'dora_tnv_current_user_v1'

function randomHex(bytes = 12): string {
  const arr = new Uint8Array(bytes)
  crypto.getRandomValues(arr)
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('')
}

async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input)
  const digest = await crypto.subtle.digest('SHA-256', encoded)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

export function loadAccounts(): UserAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? (parsed as UserAccount[]) : []
  } catch {
    return []
  }
}

function saveAccounts(accounts: UserAccount[]): void {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
}

export function loadCurrentUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY)
    if (!raw) return null
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

export function saveCurrentUser(user: AuthUser | null): void {
  if (!user) {
    localStorage.removeItem(CURRENT_USER_KEY)
  } else {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
  }
}

function toPublicUser(acc: UserAccount): AuthUser {
  return {
    id: acc.id,
    username: acc.username,
    displayName: acc.displayName,
    email: acc.email,
    createdAt: acc.createdAt,
    lastLoginAt: acc.lastLoginAt,
  }
}

export async function registerAccount(params: {
  displayName: string
  username: string
  email: string
  password: string
}): Promise<{ ok: true; user: AuthUser } | { ok: false; error: string }> {
  const displayName = params.displayName.trim()
  const username = params.username.trim().toLowerCase()
  const email = params.email.trim().toLowerCase()
  const password = params.password

  if (displayName.length < 2) {
    return { ok: false, error: 'Tên hiển thị cần ít nhất 2 ký tự.' }
  }
  if (!/^[a-z0-9._-]{3,24}$/.test(username)) {
    return {
      ok: false,
      error: 'Tên đăng nhập gồm 3–24 ký tự (chữ thường không dấu, số, dấu . _ -).',
    }
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Email không đúng định dạng.' }
  }
  if (password.length < 6) {
    return { ok: false, error: 'Mật khẩu cần ít nhất 6 ký tự.' }
  }

  const accounts = loadAccounts()
  if (accounts.some((a) => a.username === username)) {
    return { ok: false, error: 'Tên đăng nhập này đã được sử dụng.' }
  }
  if (email && accounts.some((a) => a.email && a.email === email)) {
    return { ok: false, error: 'Email này đã được đăng ký trước đó.' }
  }

  const salt = randomHex(12)
  const passwordHash = await sha256Hex(`${salt}:${password}`)
  const now = Date.now()
  const newAccount: UserAccount = {
    id: `u_${randomHex(6)}`,
    username,
    displayName,
    email,
    passwordHash,
    salt,
    createdAt: now,
    lastLoginAt: now,
  }

  saveAccounts([...accounts, newAccount])
  const publicUser = toPublicUser(newAccount)
  saveCurrentUser(publicUser)
  return { ok: true, user: publicUser }
}

export async function loginAccount(params: {
  identifier: string
  password: string
}): Promise<{ ok: true; user: AuthUser } | { ok: false; error: string }> {
  const identifier = params.identifier.trim().toLowerCase()
  const password = params.password

  if (!identifier || !password) {
    return { ok: false, error: 'Vui lòng nhập đầy đủ tên đăng nhập/email và mật khẩu.' }
  }

  const accounts = loadAccounts()
  const found = accounts.find(
    (a) => a.username === identifier || (a.email && a.email === identifier),
  )
  if (!found) {
    return { ok: false, error: 'Không tìm thấy tài khoản này. Hãy kiểm tra lại hoặc đăng ký mới.' }
  }

  const checkHash = await sha256Hex(`${found.salt}:${password}`)
  if (checkHash !== found.passwordHash) {
    return { ok: false, error: 'Mật khẩu chưa chính xác. Vui lòng thử lại.' }
  }

  found.lastLoginAt = Date.now()
  saveAccounts(accounts)
  const publicUser = toPublicUser(found)
  saveCurrentUser(publicUser)
  return { ok: true, user: publicUser }
}

export function logoutAccount(): void {
  saveCurrentUser(null)
}
