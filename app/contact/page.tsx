"use client"

import { useState } from "react"
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { FadeIn } from "@/components/ui/motion-primitives"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"

export default function ContactPage() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim() || !message.trim()) {
      toast.add({
        title: "Missing Information",
        description: "Please fill in your name, phone number, and message.",
        type: "error",
      })
      return
    }

    toast.add({
      title: "Message Sent",
      description:
        "Our reception desk received your message and will contact you shortly.",
      type: "success",
    })
    setName("")
    setPhone("")
    setMessage("")
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] w-full bg-[#f8fafc] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <FadeIn>
          <p className="text-xs font-semibold tracking-wider text-[#005c8a] uppercase">
            Chamber Help Desk
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Contact Reception
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Have a question about appointment slots, prescriptions, or chamber
            hours? Send a quick message to our desk.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <FadeIn delay={0.05} className="lg:col-span-5">
            <Card className="h-full rounded-2xl border border-slate-200/80 bg-white shadow-xs">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-900">
                  MediCare Chamber
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-[#005c8a]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Address</p>
                    <p>Arambag, Road-107, Dhaka</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 size-4 shrink-0 text-[#005c8a]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <a
                      href="tel:+8801712821902"
                      className="hover:text-[#005c8a]"
                    >
                      +880 1712821902
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 size-4 shrink-0 text-[#005c8a]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <a
                      href="mailto:appointments@medicarechambers.com"
                      className="hover:text-[#005c8a]"
                    >
                      appointments@medicarechambers.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-[#005c8a]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Hours</p>
                    <p>Sat–Thu, 9:30 AM – 8:00 PM</p>
                    <p className="text-xs text-slate-500">Friday: Closed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-7">
            <Card className="rounded-2xl border border-slate-200/80 bg-white shadow-xs">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-900">
                  Send a Quick Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Full Name
                      </label>
                      <Input
                        id="contact-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Phone Number
                      </label>
                      <Input
                        id="contact-phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+880 17..."
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Message
                    </label>
                    <Textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our reception desk help you?"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="h-10 cursor-pointer gap-2 rounded-lg bg-[#005c8a] px-5 text-sm font-semibold text-white hover:bg-[#004a70]"
                  >
                    <span>Send Message</span>
                    <Send className="size-4" aria-hidden="true" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
