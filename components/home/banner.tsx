"use client"

import { BannerSlider, type BannerSlide } from "@/components/home/banner-slider"
import { useSession } from "@/lib/auth-client"

type UserRole = "patient" | "doctor" | "receptionist"

const ROLE_SLIDES: Record<UserRole, BannerSlide[]> = {
  patient: [
    {
      badge: "Smart Chamber Booking",
      title: "Your Health,",
      highlight: "Our Priority.",
      description:
        "Book your chamber consultation in seconds, get your live queue token, and skip waiting-room chaos.",
      image: "/images/patients/photo-1758691462666-6470b740f544.avif",
      primaryCta: {
        label: "Book Appointment",
        href: "/dashboard/patient/book-appointment",
      },
      secondaryCta: { label: "My Dashboard", href: "/dashboard/patient" },
      features: ["Instant Token", "Live Queue Sync", "Digital Prescriptions"],
    },
    {
      badge: "Digital Medical Records",
      title: "Prescriptions,",
      highlight: "Always Accessible.",
      description:
        "Review doctor advice, lab tests, and past visit summaries anytime from your personal patient portal.",
      image: "/images/patients/premium_photo-1661687556942-d3ee92079fb8.avif",
      primaryCta: {
        label: "Medical Records",
        href: "/dashboard/patient/medical-records",
      },
      secondaryCta: {
        label: "Book Appointment",
        href: "/dashboard/patient/book-appointment",
      },
      features: ["Verified Rx", "Visit History", "24/7 Portal Access"],
    },
    {
      badge: "Personal Health Profile",
      title: "Care Tailored",
      highlight: "To You.",
      description:
        "Keep your vitals, allergies, and contact details updated so every consultation starts smoothly.",
      image: "/images/patients/premium_photo-1726812106393-b0a2f262f9ac.avif",
      primaryCta: {
        label: "Update Profile",
        href: "/dashboard/patient/profile&setting",
      },
      secondaryCta: { label: "My Dashboard", href: "/dashboard/patient" },
      features: ["10+ Yrs Experience", "Board Certified", "Zero Waiting Line"],
    },
  ],
  doctor: [
    {
      badge: "Doctor Clinical Console",
      title: "Focus on Care,",
      highlight: "Not Paperwork.",
      description:
        "Monitor your live patient queue, call the next waiting token, and manage daily consultations effortlessly.",
      image: "/images/doctor/photo-1532938911079-1b06ac7ceec7.avif",
      primaryCta: { label: "Doctor Dashboard", href: "/dashboard/doctor" },
      secondaryCta: {
        label: "Consultation & Rx",
        href: "/dashboard/doctor/consultation-prescription",
      },
      features: ["Live Queue Control", "1-Click Call Next", "Smart Scheduling"],
    },
    {
      badge: "Digital Prescription Suite",
      title: "Issue & Edit Rx",
      highlight: "In Seconds.",
      description:
        "Write structured prescriptions with dosage, lab tests, and follow-up dates directly during consultation.",
      image: "/images/doctor/photo-1758691462071-757bca955439.avif",
      primaryCta: {
        label: "Start Consultation",
        href: "/dashboard/doctor/consultation-prescription",
      },
      secondaryCta: {
        label: "All Patients",
        href: "/dashboard/doctor/patients",
      },
      features: ["Digital Rx", "Full Visit History", "Follow-up Tracking"],
    },
    {
      badge: "Chamber & Revenue Analytics",
      title: "Complete Chamber",
      highlight: "Oversight.",
      description:
        "Track monthly consultation revenue, manage time slots, and coordinate receptionists from one place.",
      image: "/images/doctor/photo-1758691462126-2ee47c8bf9e7.avif",
      primaryCta: {
        label: "Payments & Reports",
        href: "/dashboard/doctor/payments-reports",
      },
      secondaryCta: {
        label: "Chamber Settings",
        href: "/dashboard/doctor/doctor-setting",
      },
      features: ["Revenue Reports", "Slot Management", "Staff Control"],
    },
  ],
  receptionist: [
    {
      badge: "Front Desk Operations",
      title: "Smooth Desk,",
      highlight: "Happy Patients.",
      description:
        "Manage walk-in and phone bookings, check-in arriving patients, and keep the chamber queue flowing.",
      image: "/images/receptionist/photo-1581982231900-6a1a46b744c9.avif",
      primaryCta: { label: "Desk Dashboard", href: "/dashboard/receptionist" },
      secondaryCta: {
        label: "Check-in & Queue",
        href: "/dashboard/receptionist/check-in-queue",
      },
      features: ["Walk-in Booking", "Live Check-in", "Token Sync"],
    },
    {
      badge: "Walk-in & Phone Booking",
      title: "Register & Book",
      highlight: "Instantly.",
      description:
        "Look up returning patients by phone number or register new walk-ins with instant slot assignment.",
      image: "/images/receptionist/photo-1691934310598-27528df21f9c.avif",
      primaryCta: {
        label: "Book for Patient",
        href: "/dashboard/receptionist/appointment-booking",
      },
      secondaryCta: { label: "Desk Dashboard", href: "/dashboard/receptionist" },
      features: ["Phone Lookup", "Instant Token", "Zero Double Booking"],
    },
    {
      badge: "Billing & Invoice Desk",
      title: "Fast Billing,",
      highlight: "Clear Records.",
      description:
        "Collect consultation fees, update payment statuses, and print clean patient receipts in one click.",
      image:
        "/images/receptionist/premium_photo-1661955607472-07eff10dafa1.avif",
      primaryCta: {
        label: "Billing & Invoice",
        href: "/dashboard/receptionist/billing-invoice",
      },
      secondaryCta: {
        label: "Check-in & Queue",
        href: "/dashboard/receptionist/check-in-queue",
      },
      features: ["Fee Collection", "Printable Receipts", "Daily Summary"],
    },
  ],
}

export default function BannerPage() {
  const { data: session } = useSession()
  const role = (session?.user?.role as UserRole) || "patient"
  const slides = ROLE_SLIDES[role] ?? ROLE_SLIDES.patient

  return (
    <section className="relative w-full overflow-hidden bg-slate-950">
      <BannerSlider roleKey={role} slides={slides} />
    </section>
  )
}
