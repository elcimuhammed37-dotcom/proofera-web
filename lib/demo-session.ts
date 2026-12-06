"use client"

import { useSyncExternalStore } from "react"

export interface DemoUser {
  name: string
  email: string
}

const STORAGE_KEY = "proofera_demo_session"
const CHANGE_EVENT = "proofera-session-change"

export const DEMO_DEFAULT_USER: DemoUser = {
  name: "Taha Elçi",
  email: "ogrenci@proofera.com",
}

let cachedRaw: string | null | undefined = undefined
let cachedSession: DemoUser | null = null

export function getDemoSession(): DemoUser | null {
  if (typeof window === "undefined") {
    return null
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === cachedRaw) {
      return cachedSession
    }
    cachedRaw = raw
    if (!raw) {
      cachedSession = null
      return null
    }
    const parsed = JSON.parse(raw) as Partial<DemoUser>
    if (parsed && typeof parsed.email === "string" && parsed.email.trim()) {
      cachedSession = {
        name: typeof parsed.name === "string" && parsed.name.trim() ? parsed.name.trim() : DEMO_DEFAULT_USER.name,
        email: parsed.email.trim(),
      }
      return cachedSession
    }
    cachedSession = null
    return null
  } catch {
    cachedSession = null
    return null
  }
}

export function setDemoSession(input?: Partial<DemoUser>): DemoUser {
  const email = input?.email?.trim() || DEMO_DEFAULT_USER.email
  const derivedName =
    input?.name?.trim() ||
    (email.toLowerCase() === DEMO_DEFAULT_USER.email ? DEMO_DEFAULT_USER.name : email.split("@")[0] || DEMO_DEFAULT_USER.name)

  const user: DemoUser = { name: derivedName, email }
  if (typeof window !== "undefined") {
    try {
      const serialized = JSON.stringify(user)
      window.localStorage.setItem(STORAGE_KEY, serialized)
      cachedRaw = serialized
      cachedSession = user
      window.dispatchEvent(new Event(CHANGE_EVENT))
    } catch {
      // Depolama erişimi kısıtlıysa bellek önbelleğini güncelle
      cachedSession = user
    }
  }
  return user
}

export function clearDemoSession(): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Yoksay
    }
    cachedRaw = null
    cachedSession = null
    window.dispatchEvent(new Event(CHANGE_EVENT))
  }
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {}
  }
  const handler = () => callback()
  window.addEventListener("storage", handler)
  window.addEventListener(CHANGE_EVENT, handler)
  return () => {
    window.removeEventListener("storage", handler)
    window.removeEventListener(CHANGE_EVENT, handler)
  }
}

/** İstemcide hidrasyon tamamlanana kadar `undefined`, sonrasında aktif kullanıcı veya `null` döner. */
export function useDemoSession(): DemoUser | null | undefined {
  return useSyncExternalStore(
    subscribe,
    () => getDemoSession(),
    () => undefined
  )
}
