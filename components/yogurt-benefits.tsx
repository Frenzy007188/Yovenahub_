"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function YogurtBenefits() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const benefits = [
    {
      icon: "🦠",
      title: "Probiotics & Gut Health",
      description:
        "Rich in beneficial probiotics that support digestive health and strengthen your immune system naturally.",
    },
    {
      icon: "💪",
      title: "High in Protein",
      description: "Excellent source of protein for muscle building and recovery. Perfect for fitness enthusiasts.",
    },
    {
      icon: "🥛",
      title: "Calcium & Strength",
      description: "Strong source of calcium for healthy bones and teeth. Essential minerals for overall wellness.",
    },
    {
      icon: "✨",
      title: "Natural Ingredients",
      description: "No artificial colors, flavors, or preservatives. Just pure, natural goodness in every spoonful.",
    },
    {
      icon: "🧠",
      title: "Brain Health",
      description: "Contains nutrients that support cognitive function and mental clarity throughout your day.",
    },
    {
      icon: "⚡",
      title: "Energy Boost",
      description: "Quick source of energy with sustained release of nutrients for lasting vitality.",
    },
  ]

  return (
    <section id="benefits" ref={ref} className="py-20 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary text-lg font-semibold mb-4">Why Choose Yo and More</p>
          <h2 className="text-4xl md:text-5xl font-bold">Health Benefits</h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Discover the nutritional advantages that make Yo and More the perfect choice for health-conscious consumers
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`group p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Icon container */}
              <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>

              {/* Accent line */}
              <div className="w-0 h-1 bg-primary mt-6 group-hover:w-12 transition-all duration-300" />
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-16 p-12 bg-primary/5 rounded-2xl border border-primary/20">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Nutritional Excellence</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Lactose-friendly options available</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Low sugar varieties with natural sweeteners</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Vegan-friendly alternative lines</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Rich in essential amino acids</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Quality Assurance</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Certified organic ingredients</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>ISO 9001 certified production</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Cold chain maintained throughout</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Regular third-party lab testing</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
