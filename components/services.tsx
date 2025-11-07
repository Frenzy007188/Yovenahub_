"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const services = [
    {
      number: "01",
      title: "Business Consulting",
      description: "Strategic guidance to optimize operations and drive sustainable business growth.",
      features: ["Market Analysis", "Strategy Planning", "Performance Metrics"],
    },
    {
      number: "02",
      title: "Digital Transformation",
      description: "Modernize your business processes with advanced technology solutions.",
      features: ["Cloud Migration", "API Integration", "System Automation"],
    },
    {
      number: "03",
      title: "Enterprise Solutions",
      description: "Comprehensive platform addressing all your organizational needs.",
      features: ["CRM Systems", "ERP Implementation", "Data Management"],
    },
    {
      number: "04",
      title: "Support Services",
      description: "Dedicated technical support ensuring continuous business operations.",
      features: ["24/7 Monitoring", "Quick Response", "Preventive Maintenance"],
    },
  ]

  return (
    <section id="services" ref={ref} className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="mb-16">
          <p className="text-primary text-lg font-semibold mb-4">Our Services</p>
          <h2 className="text-4xl md:text-5xl font-bold max-w-2xl">
            Comprehensive Solutions Tailored for Your Success
          </h2>
        </div>

        {/* Services list */}
        <div className="space-y-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group grid md:grid-cols-4 gap-8 p-8 bg-card rounded-xl border border-border hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-500 ${
                isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              <div className="text-6xl font-bold text-primary/30 group-hover:text-primary/50 transition-colors">
                {service.number}
              </div>
              <div className="md:col-span-3">
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                <div className="flex flex-wrap gap-3">
                  {service.features.map((feature, idx) => (
                    <span key={idx} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
