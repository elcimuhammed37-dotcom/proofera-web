const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function emailError(email: string): string | undefined {
  if (!email.trim()) {
    return "E-posta adresinizi girin."
  }
  if (!EMAIL.test(email.trim())) {
    return "Geçerli bir e-posta adresi girin (ör. ad@ornek.com)."
  }
  return undefined
}

export function passwordError(password: string): string | undefined {
  if (!password) {
    return "Şifrenizi girin."
  }
  return undefined
}

export function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : "Bir sorun oluştu. Lütfen tekrar deneyin."
}
