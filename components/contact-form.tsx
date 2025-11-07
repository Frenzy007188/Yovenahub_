"use client"

import type React from "react"
import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function ContactForm() {
  const ref = useRef(null)
  const isInView = useInView(ref)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("https://formspree.io/f/xyzbrqzn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          subject: formData.subject,
          message: formData.message,
          type: "contact",
        }),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          subject: "",
          message: "",
        })
        setTimeout(() => setSubmitStatus("idle"), 5000)
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" ref={ref} className="py-12 md:py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-primary text-base md:text-lg font-semibold mb-4">Get In Touch</p>
          <h2 className="text-3xl md:text-5xl font-bold">Contact Us</h2>
          <p className="text-muted-foreground text-base md:text-lg mt-4 max-w-2xl mx-auto">
            Have questions or ready to collaborate? We'd love to hear from you.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-8 mb-12">
          {/* Address Card */}
          <div
            className={`p-4 md:p-6 bg-card rounded-lg border border-border transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="text-2xl md:text-3xl mb-3">📍</div>
            <h3 className="font-bold text-sm md:text-base mb-2">Address</h3>
            <p className="text-muted-foreground text-xs md:text-sm">
              17, Adaramodu Street
              <br />
              Enterprise District
            </p>
          </div>

          {/* Phone Card */}
          <div
            className={`p-4 md:p-6 bg-card rounded-lg border border-border transition-all duration-1000 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="text-2xl md:text-3xl mb-3">📞</div>
            <h3 className="font-bold text-sm md:text-base mb-2">Phone</h3>
            <p className="text-muted-foreground text-xs md:text-sm">
              <a href="tel:07014591929" className="hover:text-primary transition-colors">
                07014591929
              </a>
            </p>
          </div>

          {/* WhatsApp Card - Added WhatsApp contact option */}
          <div
            className={`p-4 md:p-6 bg-card rounded-lg border border-border transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="text-2xl md:text-3xl mb-3">💬</div>
            <h3 className="font-bold text-sm md:text-base mb-2">WhatsApp</h3>
            <p className="text-muted-foreground text-xs md:text-sm">
              <a
                href="https://wa.me/2347014591929"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Message on WhatsApp
              </a>
            </p>
          </div>
        </div>

        {/* Contact Form - Redesigned with avatar and better mobile responsiveness */}
        <div
          className={`p-4 md:p-8 bg-card rounded-xl border border-border transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Header with Avatar */}
          <div className="flex items-center gap-4 md:gap-6 mb-8">
            <div className="w-12 md:w-16 h-12 md:h-16 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center flex-shrink-0">
              <span className="text-xl md:text-2xl">✉️</span>
            </div>
            <div className="text-left">
              <h3 className="text-lg md:text-xl font-bold">Send us a Message</h3>
              <p className="text-xs md:text-sm text-muted-foreground">We'll respond within 24 hours</p>
            </div>
          </div>

          {submitStatus === "success" && (
            <div className="mb-6 p-3 md:p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-xs md:text-sm">
              ✓ Message sent successfully! We'll get back to you soon.
            </div>
          )}

          {submitStatus === "error" && (
            <div className="mb-6 p-3 md:p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-xs md:text-sm">
              ✕ Error sending message. Please try again.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="px-3 md:px-4 py-2 md:py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm md:text-base"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="px-3 md:px-4 py-2 md:py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm md:text-base"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="px-3 md:px-4 py-2 md:py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm md:text-base"
              />
              <input
                type="text"
                placeholder="Company Name"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="px-3 md:px-4 py-2 md:py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm md:text-base"
              />
            </div>

            <input
              type="text"
              placeholder="Subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-3 md:px-4 py-2 md:py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm md:text-base"
              required
            />

            <textarea
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-3 md:px-4 py-2 md:py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none text-sm md:text-base"
              rows={5}
              required
            />

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 md:py-3 px-4 md:px-6 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              <a
                href="https://wa.me/2347014591929"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 md:py-3 px-4 md:px-6 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all text-center text-sm md:text-base"
              >
                Message on WhatsApp
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
