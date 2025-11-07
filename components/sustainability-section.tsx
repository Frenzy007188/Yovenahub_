"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function SustainabilitySection() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const initiatives = [
    {
      icon: "♻️",
      title: "Eco-Friendly Packaging",
      description: "100% recyclable and biodegradable packaging materials to reduce environmental impact",
    },
    {
      icon: "🌱",
      title: "Sustainable Sourcing",
      description: "Partner with local farms using sustainable agricultural practices for our milk supply",
    },
    {
      icon: "💧",
      title: "Water Conservation",
      description: "Advanced water treatment and recycling systems in our production facilities",
    },
    {
      icon: "⚡",
      title: "Renewable Energy",
      description: "Powered by renewable energy sources to minimize our carbon footprint",
    },
    {
      icon: "🌍",
      title: "Community Support",
      description: "Supporting local communities through fair trade practices and educational programs",
    },
    {
      icon: "🔬",
      title: "Research & Innovation",
      description: "Continuous R&D for healthier, more sustainable food production methods",
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary text-lg font-semibold mb-4">Our Commitment</p>
          <h2 className="text-4xl md:text-5xl font-bold">Sustainability & Impact</h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            We care about our planet as much as we care about our products. Here's how we're making a difference.
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {initiatives.map((initiative, index) => (
            <div
              key={index}
              className={`group p-8 bg-card rounded-xl border border-border hover:border-primary transition-all duration-500 transform hover:scale-105 hover:shadow-xl hover:shadow-primary/20 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="text-5xl mb-4 transform group-hover:scale-125 transition-transform duration-300">
                {initiative.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{initiative.title}</h3>
              <p className="text-muted-foreground">{initiative.description}</p>
            </div>
          ))}
        </div>

        {/* Impact metrics */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20 p-12">
          <h3 className="text-2xl font-bold text-center mb-12">Our Impact by Numbers</h3>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">95%</p>
              <p className="text-muted-foreground">Waste Recycled</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">100K+</p>
              <p className="text-muted-foreground">Tons CO2 Reduced</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">500+</p>
              <p className="text-muted-foreground">Local Jobs Created</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">20K+</p>
              <p className="text-muted-foreground">People Educated</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
