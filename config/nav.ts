import { GlobeIcon, LayoutDashboardIcon, ShieldCheckIcon, SwordsIcon } from "lucide-react"

import type { NavGroup, NavLink } from "@/kit/shell/types"

/**
 * Tek liste kenar çubuğunu, üst menüyü, ⌘K'yı ve G kısayollarını besler
 * (G, ardından harf: sayfaya git).
 */
export const NAV: NavGroup[] = [
  {
    items: [
      { title: "Genel Bakış", href: "/dashboard", icon: LayoutDashboardIcon, shortcut: "o" },
      { title: "Uygulamalı Quiz", href: "/quiz", icon: SwordsIcon, shortcut: "q" },
      { title: "Sertifikalar & Doğrulama", href: "/certificates", icon: ShieldCheckIcon, shortcut: "v" },
      { title: "Tanıtım Sayfası", href: "/tanitim", icon: GlobeIcon, shortcut: "t" },
    ],
  },
]

export const SECONDARY_NAV: NavLink[] = []
