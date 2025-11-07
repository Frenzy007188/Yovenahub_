"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function Partners() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const partners = [
    { name: "Premium Retail Chain", category: "Distribution" },
    { name: "Health & Wellness Centers", category: "Partnership" },
    { name: "Organic Farm Network", category: "Sourcing" },
    { name: "Food Safety Labs", category: "Testing" },
    { name: "Eco-Packaging Inc", category: "Sustainability" },
    { name: "Community Health Org", category: "Social Impact" },
  ]

  return (
    <section id="partners" ref={ref} className="py-20 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary text-lg font-semibold mb-4">Strategic Partnerships</p>
          <h2 className="text-4xl md:text-5xl font-bold">Our Trusted Partners</h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Collaborating with industry leaders to deliver excellence
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className={`group p-8 bg-card rounded-xl border border-border hover:border-primary transition-all duration-500 transform hover:scale-105 text-center ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">🤝</div>
              <h3 className="text-xl font-bold mb-2">{partner.name}</h3>
              <span className="inline-block px-4 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full">
                {partner.category}
              </span>
            </div>
          ))}
        </div>

        {/* Partnership CTA */}
        <div className="mt-16 p-12 bg-primary/5 rounded-2xl border border-primary/20 text-center">
          <h3 className="text-2xl font-bold mb-4">Interested in Partnership?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            We're always looking for like-minded organizations to collaborate with. Let's create something amazing
            together.
          </p>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all">
            Contact us for Partnerships
          </button>
        </div>
      </div>
    </section>
  )
}
