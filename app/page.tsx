import { Suspense } from "react"

import AuthSuccessToast from "@/components/common/auth-success-toast"
import BannerPage from "@/components/home/banner"
import CtaBanner from "@/components/home/cta-banner"
import HowItWorks from "@/components/home/how-it-works"
import VisitChamber from "@/components/home/visit-chamber"
import WhyChoose from "@/components/home/why-choose"
import { FadeIn, ScrollReveal } from "@/components/ui/motion-primitives"

export default function Page() {
  return (
    <main>
      <Suspense fallback={null}>
        <AuthSuccessToast />
      </Suspense>
      <FadeIn y={14}>
        <BannerPage />
      </FadeIn>
      <ScrollReveal>
        <HowItWorks />
      </ScrollReveal>
      <ScrollReveal>
        <WhyChoose />
      </ScrollReveal>
      <ScrollReveal>
        <VisitChamber />
      </ScrollReveal>
      <ScrollReveal>
        <CtaBanner />
      </ScrollReveal>
    </main>
  )
}
