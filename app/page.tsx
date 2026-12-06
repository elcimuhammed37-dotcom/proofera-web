"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"

import { getDemoSession } from "@/lib/demo-session"

/**
 * Ana adres (`/`): oturum açıksa `/dashboard`, açık değilse doğrudan `/giris`
 * ekranına yönlendirir.
 */
export default function RootRedirectPage() {
  const router = useRouter()

  useEffect(() => {
    const session = getDemoSession()
    router.replace(session ? "/dashboard" : "/giris")
  }, [router])

  return <div className="min-h-svh bg-background" />
}
