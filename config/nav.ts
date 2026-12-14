import { BadgeCheckIcon, BriefcaseIcon, GlobeIcon, LayoutDashboardIcon, MessagesSquareIcon } from "lucide-react"

import type { NavGroup, NavLink } from "@/kit/shell/types"

/**
 * Tek liste kenar çubuğunu, üst menüyü, ⌘K'yı ve G kısayollarını besler
 * (G, ardından harf: sayfaya git).
 */
export const NAV: NavGroup[] = [
  {
    items: [
      { title: "Genel Bakış", href: "/dashboard", icon: LayoutDashboardIcon, shortcut: "o" },
      { title: "İş Simülasyonları", href: "/is-simulasyonlari", icon: BriefcaseIcon, shortcut: "s" },
      { title: "Dinamik Mülakat", href: "/dinamik-mulakat", icon: MessagesSquareIcon, shortcut: "m" },
      { title: "Yetkinlik Profilim & Kanıtlar", href: "/profilim", icon: BadgeCheckIcon, shortcut: "p" },
      { title: "Tanıtım Sayfası", href: "/tanitim", icon: GlobeIcon, shortcut: "t" },
    ],
  },
]

export const SECONDARY_NAV: NavLink[] = []
