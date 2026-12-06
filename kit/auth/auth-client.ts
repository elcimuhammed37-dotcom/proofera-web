export interface AuthResult {
  needsCode: boolean
}

export const DEMO_WRONG_CODE = "000000"

function wait(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const authClient = {
  async signIn(email: string, password: string): Promise<AuthResult> {
    await wait()
    if (!email.trim() || !password) {
      throw new Error("E-posta ve şifre alanlarını doldurun.")
    }
    return { needsCode: false }
  },

  async signInWith(provider: "google" | "apple"): Promise<AuthResult> {
    await wait(350)
    void provider
    return { needsCode: false }
  },

  async signUp(input: { name: string; email: string; password: string; workspace: string }): Promise<void> {
    await wait()
    if (!input.email.trim() || !input.password) {
      throw new Error("Lütfen tüm zorunlu alanları doldurun.")
    }
  },

  async requestPasswordReset(email: string): Promise<void> {
    await wait()
    void email
  },

  async verifyCode(code: string): Promise<void> {
    await wait(300)
    if (code === DEMO_WRONG_CODE) {
      throw new Error("Girilen doğrulama kodu hatalı veya süresi dolmuş.")
    }
  },

  async resetPassword(code: string, password: string): Promise<void> {
    await wait()
    if (code === DEMO_WRONG_CODE) {
      throw new Error("Girilen doğrulama kodu hatalı veya süresi dolmuş.")
    }
    void password
  },
}
