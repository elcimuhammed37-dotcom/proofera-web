import type { Metadata } from "next"

import { ProfilePage } from "@/features/profile/profile-page"

export const metadata: Metadata = {
  title: "Yetkinlik Profilim & Kanıtlar",
  description: "Güvenilirlik düzeyine göre etiketlenmiş paylaşılabilir dijital kariyer profili.",
}

export default function Page() {
  return <ProfilePage />
}
