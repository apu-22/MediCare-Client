"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"
import { Autoplay, EffectFade, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/effect-fade"
import "swiper/css/pagination"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface BannerSlide {
  badge: string
  title: string
  highlight: string
  description: string
  image: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
  features: [string, string, string]
}

interface BannerSliderProps {
  roleKey: string
  slides: BannerSlide[]
}

export function BannerSlider({ roleKey, slides }: BannerSliderProps) {
  return (
    <Swiper
      key={roleKey}
      modules={[Autoplay, Pagination, EffectFade]}
      effect="fade"
      loop
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      className="min-h-[540px] w-full sm:h-[560px] lg:h-[600px] [&_.swiper-pagination]:!bottom-5 [&_.swiper-pagination-bullet]:!h-2 [&_.swiper-pagination-bullet]:!w-2 [&_.swiper-pagination-bullet]:!rounded-full [&_.swiper-pagination-bullet]:!bg-white/40 [&_.swiper-pagination-bullet]:!opacity-100 [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet-active]:!w-7 [&_.swiper-pagination-bullet-active]:!bg-sky-400"
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={slide.image} className="relative h-full w-full">
          {/* Background Image */}
          <Image
            src={slide.image}
            alt={`${slide.title} ${slide.highlight}`}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Dark Medical Navy Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#041827]/95 via-[#07273d]/80 to-slate-950/45"
          />

          {/* Content */}
          <div className="relative z-10 mx-auto flex min-h-[540px] max-w-7xl items-center px-4 pt-10 pb-16 sm:h-full sm:min-h-0 sm:px-6 sm:py-0 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-[#005c8a]/35 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-200 backdrop-blur-sm">
                <Sparkles className="size-3.5 text-sky-300" aria-hidden="true" />
                <span>{slide.badge}</span>
              </div>

              <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
                {slide.title}{" "}
                <span className="block text-sky-400">{slide.highlight}</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {slide.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href={slide.primaryCta.href}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "h-11 gap-2 rounded-lg bg-[#005c8a] px-6 text-sm font-semibold text-white shadow-sm hover:bg-[#0070a8]"
                  )}
                >
                  <span>{slide.primaryCta.label}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>

                <Link
                  href={slide.secondaryCta.href}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-11 rounded-lg border-sky-200/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/15 hover:text-white"
                  )}
                >
                  {slide.secondaryCta.label}
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5">
                {slide.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 text-xs font-medium text-slate-200 sm:text-sm"
                  >
                    <CheckCircle2
                      className="size-4 shrink-0 text-sky-400"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
