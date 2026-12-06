import { BRAND } from "@/config/brand"
import type { ShellConfig } from "@/kit/shell/types"

import { NAV, SECONDARY_NAV } from "./nav"

/** Her kontrol paneli sayfasını saran kabuk. Ad ve logo config/brand.ts dosyasından gelir. */
export const SITE: ShellConfig = {
  brand: { name: BRAND.name, logo: BRAND.mark },
  nav: NAV,
  secondary: SECONDARY_NAV,
  workspaces: [{ id: "ogrenci", name: BRAND.name, description: "Öğrenci Paneli", logo: BRAND.mark }],
  workspaceLabels: { group: "Panel", add: "" },
  user: { name: "Taha Elçi", email: "ogrenci@proofera.com" },
}
