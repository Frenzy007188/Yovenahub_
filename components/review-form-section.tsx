"use client"

import type React from "react"

import { useState } from "react"

export default function ReviewFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Link will be added here
      const response = await fetch("", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        alert("Thank you for your review!")
        setFormData({ name: "", email: "", message: "" })
      }
    } catch (error) {
      console.error("Error submitting review:", error)
      alert("Error submitting review. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="py-12 md:py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10 relative overflow-hidden px-4 md:px-0">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-primary text-base md:text-lg font-semibold mb-4">Share Your Thoughts</p>
          <h2 className="text-2xl md:text-5xl font-bold text-foreground mb-4">Send Us Your Review</h2>
          <p className="text-muted-foreground text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
            We value your feedback! Tell us about your experience with Yovena Hub products. Your reviews help us improve
            and create better yogurt experiences for everyone.
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        {/* Form Section */}
        <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 md:p-10 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name and Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground placeholder:text-muted-foreground"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground placeholder:text-muted-foreground"
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Your Review</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Share your experience with Yovena Hub. What did you love? Any suggestions for improvement?"
                rows={6}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none text-foreground placeholder:text-muted-foreground"
                required
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 justify-center md:justify-end pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="px-8 py-3 md:py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm md:text-base"
              >
                {isLoading ? "Sending..." : "Send Review"}
              </button>
            </div>
          </form>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-12 md:mt-16">
          <div className="p-6 bg-background/50 border border-border rounded-xl hover:border-primary transition-colors text-center">
            <div className="text-3xl md:text-4xl mb-3">✓</div>
            <h3 className="font-semibold text-foreground mb-2">Quick & Easy</h3>
            <p className="text-sm text-muted-foreground">Share your thoughts in just a few minutes</p>
          </div>
          <div className="p-6 bg-background/50 border border-border rounded-xl hover:border-primary transition-colors text-center">
            <div className="text-3xl md:text-4xl mb-3">🎯</div>
            <h3 className="font-semibold text-foreground mb-2">Your Voice Matters</h3>
            <p className="text-sm text-muted-foreground">Help us improve our products and services</p>
          </div>
          <div className="p-6 bg-background/50 border border-border rounded-xl hover:border-primary transition-colors text-center">
            <div className="text-3xl md:text-4xl mb-3">⭐</div>
            <h3 className="font-semibold text-foreground mb-2">Featured Review</h3>
            <p className="text-sm text-muted-foreground">Your review may be featured on our site</p>
          </div>
        </div>
      </div>
    </section>
  )
}
