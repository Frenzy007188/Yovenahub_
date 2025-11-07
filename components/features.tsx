"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const features = [
    {
      icon: "🎯",
      title: "Strategic Focus",
      description: "Aligned business objectives with proven strategies for sustained growth and market leadership.",
    },
    {
      icon: "🚀",
      title: "Rapid Deployment",
      description: "Quick implementation timelines without compromising quality or comprehensive service delivery.",
    },
    {
      icon: "🛡️",
      title: "Secure Solutions",
      description: "Enterprise-grade security protocols protecting your business assets and confidential data.",
    },
    {
      icon: "💡",
      title: "Innovation First",
      description: "Cutting-edge technologies and methodologies keeping your business ahead of competition.",
    },
    {
      icon: "📊",
      title: "Data Insights",
      description: "Advanced analytics providing actionable insights for informed business decisions.",
    },
    {
      icon: "🤝",
      title: "Dedicated Support",
      description: "24/7 professional support team ready to assist with any challenges or requirements.",
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-card/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary text-lg font-semibold mb-4">Our Strengths</p>
          <h2 className="text-4xl md:text-5xl font-bold">Why Choose Yovena Hub</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group p-8 bg-background rounded-xl border border-border hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-500 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
