"use client"

import { KeyboardIcon, MoonIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { useRouter } from "next/navigation"
import { useEffect, useMemo } from "react"

import { NAV, SECONDARY_NAV } from "@/config/nav"
import { SITE } from "@/config/site"
import { CommandMenuProvider, type CommandAction } from "@/kit/command/command-menu"
import { AppShell } from "@/kit/shell/app-shell"
import { ShortcutsProvider, useShortcutsHelp } from "@/kit/shortcuts/shortcuts"
import { clearDemoSession, useDemoSession } from "@/lib/demo-session"

/** Kontrol panelinin çerçevesi: oturum kontrolü, kenar çubuğu, ⌘K araması ve G kısayolları. */
const LINKS = [...NAV.flatMap((group) => group.items), ...SECONDARY_NAV]

function Commands({ children }: { children: React.ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme()
  const help = useShortcutsHelp()

  const actions = useMemo<CommandAction[]>(
    () => [
      {
        id: "theme",
        title: resolvedTheme === "dark" ? "Açık temaya geç" : "Koyu temaya geç",
        icon: MoonIcon,
        shortcut: "D",
        group: "Tercihler",
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "shortcuts",
        title: "Klavye kısayolları",
        icon: KeyboardIcon,
        shortcut: "?",
        group: "Tercihler",
        run: () => help?.openHelp(),
      },
    ],
    [help, resolvedTheme, setTheme]
  )

  return (
    <CommandMenuProvider links={LINKS} actions={actions} description="Bir sayfaya git veya bir işlem çalıştır.">
      {children}
    </CommandMenuProvider>
  )
}

export function ChronicleShell({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const session = useDemoSession()

  useEffect(() => {
    if (session === null) {
      router.replace("/giris")
    }
  }, [router, session])

  const activeConfig = useMemo(
    () =>
      session
        ? {
            ...SITE,
            user: {
              ...SITE.user,
              name: session.name,
              email: session.email,
              onLogout: () => {
                clearDemoSession()
                router.replace("/giris")
              },
            },
          }
        : SITE,
    [router, session]
  )

  if (!session) {
    return <div className="min-h-svh bg-background" />
  }

  return (
    <ShortcutsProvider
      links={LINKS}
      extra={[
        { keys: ["⌘", "K"], label: "Arama ve işlemler" },
        { keys: ["⌘", "B"], label: "Kenar çubuğunu daralt veya genişlet" },
        { keys: ["D"], label: "Koyu temayı aç veya kapat" },
        { keys: ["?"], label: "Bu kısayolları göster" },
      ]}
    >
      <Commands>
        <AppShell config={activeConfig} badges={{}}>
          {children}
        </AppShell>
      </Commands>
    </ShortcutsProvider>
  )
}
