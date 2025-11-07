"use client"

import { useState, useEffect, Suspense } from "react"
import SplashScreen from "@/components/splash-screen"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import YoAndMore from "@/components/yo-and-more"
import YogurtProducts from "@/components/yogurt-products"
import ProductGallery from "@/components/product-gallery"
import YogurtBenefits from "@/components/yogurt-benefits"
import NutritionalInfo from "@/components/nutritional-info"
import SustainabilitySection from "@/components/sustainability-section"
import Statistics from "@/components/statistics"
import Testimonials from "@/components/testimonials"
import Reviews from "@/components/reviews"
import ReviewFormSection from "@/components/review-form-section"
import Partners from "@/components/partners"
import FarmStory from "@/components/farm-story"
import QualityAssurance from "@/components/quality-assurance"
import CallToAction from "@/components/call-to-action"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

function LoadingFallback() {
  return (
    <div className="w-full h-screen bg-background flex items-center justify-center">
      <div className="animate-pulse">Loading...</div>
    </div>
  )
}

function PageContent() {
  const [showSplash, setShowSplash] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  if (!isMounted) {
    return <LoadingFallback />
  }

  if (showSplash) {
    return <SplashScreen />
  }

  return (
    <main className="bg-background text-foreground">
      <Navigation />
      <Hero />
      <YoAndMore />
      <YogurtProducts />
      <ProductGallery />
      <YogurtBenefits />
      <NutritionalInfo />
      <FarmStory />
      <SustainabilitySection />
      <QualityAssurance />
      <Statistics />
      <Testimonials />
      <Reviews />
      <ReviewFormSection />
      <Partners />
      <CallToAction />
      <ContactForm />
      <Footer />
    </main>
  )
}

export default function Home() {
  return (
    <Suspense fallback={<div className="w-full h-screen bg-background" />}>
      <PageContent />
    </Suspense>
  )
}
