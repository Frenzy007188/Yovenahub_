"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const testimonials = [
    {
      text: "Yovena Hub transformed our business with innovative solutions. Absolutely outstanding service!",
      author: "Adebayo Oladipo",
      role: "CEO, Tech Innovations",
      rating: 5,
    },
    {
      text: "Yo and More yogurt is a game-changer! The quality and taste are unmatched. Highly recommended!",
      author: "Zainab Mohammed",
      role: "Health & Wellness Blogger",
      rating: 5,
    },
    {
      text: "Professional, reliable, and results-driven. The best investment we made for our enterprise.",
      author: "Chisom Nwankwo",
      role: "Managing Director, Logistics",
      rating: 5,
    },
    {
      text: "Their product development and delivery timelines are impressive. Great partnership!",
      author: "Karim Al-Hassan",
      role: "Director, International Trade",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" ref={ref} className="py-20 bg-card/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary text-lg font-semibold mb-4">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold">Success Stories</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`p-8 bg-background rounded-xl border border-border hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-500 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-xl">
                    ⭐
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-lg italic text-muted-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <p className="font-semibold">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
