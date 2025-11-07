"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function Products() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const products = [
    {
      icon: "📱",
      title: "Mobile Solutions",
      description:
        "Native and cross-platform mobile applications designed for optimal user experience and performance.",
      details: ["iOS & Android Development", "Real-time Synchronization", "Push Notifications", "Offline Capabilities"],
    },
    {
      icon: "🌐",
      title: "Web Platforms",
      description: "Responsive and scalable web applications leveraging latest frameworks and technologies.",
      details: ["React & Next.js", "Progressive Web Apps", "E-commerce Solutions", "SPA Architecture"],
    },
    {
      icon: "☁️",
      title: "Cloud Infrastructure",
      description: "Scalable cloud solutions ensuring high availability and optimal performance.",
      details: ["AWS & Azure Setup", "Auto-scaling", "Load Balancing", "Disaster Recovery"],
    },
    {
      icon: "🔐",
      title: "Security Suite",
      description: "Comprehensive security solutions protecting against modern cyber threats.",
      details: ["Penetration Testing", "Encryption Solutions", "Access Control", "Compliance Management"],
    },
    {
      icon: "📊",
      title: "Analytics Platform",
      description: "Advanced analytics tools providing deep insights into business metrics and user behavior.",
      details: ["Real-time Dashboards", "Custom Reports", "Predictive Analytics", "Data Visualization"],
    },
    {
      icon: "🤖",
      title: "AI Integration",
      description: "Artificial intelligence solutions automating processes and enhancing decision-making.",
      details: ["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Chatbot Solutions"],
    },
  ]

  return (
    <section id="products" ref={ref} className="py-20 bg-card/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary text-lg font-semibold mb-4">Our Products</p>
          <h2 className="text-4xl md:text-5xl font-bold">Premium Products & Solutions</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        {/* Products grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className={`group p-8 bg-background rounded-xl border border-border hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-500 overflow-hidden ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10 space-y-4">
                <div className="text-6xl">{product.icon}</div>
                <h3 className="text-xl font-bold">{product.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>

                <div className="pt-4 space-y-2">
                  {product.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-sm text-muted-foreground">{detail}</span>
                    </div>
                  ))}
                </div>

                <button className="mt-6 w-full py-3 px-4 bg-primary/10 text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all transform group-hover:translate-x-2">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
