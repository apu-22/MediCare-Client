import { Suspense } from "react"

import AuthSuccessToast from "@/components/common/auth-success-toast"
import BannerPage from "@/components/home/banner"
import CtaBanner from "@/components/home/cta-banner"
import HowItWorks from "@/components/home/how-it-works"
import VisitChamber from "@/components/home/visit-chamber"
import WhyChoose from "@/components/home/why-choose"

export default function Page() {
  return (
    <main>
      <Suspense fallback={null}>
        <AuthSuccessToast />
      </Suspense>
      <BannerPage />
      <HowItWorks />
      <WhyChoose />
      <VisitChamber />
      <CtaBanner />
    </main>
  )
}
