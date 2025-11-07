"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function Partnerships() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const partners = [
    { name: "Global Tech Partners", icon: "🌐" },
    { name: "Finance Solutions", icon: "💰" },
    { name: "Innovation Lab", icon: "🔬" },
    { name: "Enterprise Network", icon: "🏢" },
    { name: "Digital Transformation", icon: "📱" },
    { name: "Cloud Solutions", icon: "☁️" },
  ]

  return (
    <section id="partnerships" ref={ref} className="py-20 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary text-lg font-semibold mb-4">Our Partnerships</p>
          <h2 className="text-4xl md:text-5xl font-bold">Trusted Partners</h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            We collaborate with industry leaders to deliver exceptional results
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-6 gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className={`p-8 bg-card rounded-xl border border-border hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-500 text-center group ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 80}ms`,
              }}
            >
              <div className="text-5xl mb-4 group-hover:scale-125 transition-transform">{partner.icon}</div>
              <p className="font-semibold text-sm">{partner.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
