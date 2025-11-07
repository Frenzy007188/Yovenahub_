"use client"

import type React from "react"

import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function Reviews() {
  const ref = useRef(null)
  const isInView = useInView(ref)
  const [reviews, setReviews] = useState([
    {
      name: "Zainab Mohammed",
      company: "Health Blogger",
      rating: 5,
      text: "Yovena Hub yogurt changed my life! The taste is incredible and I can feel the difference in my gut health. Absolutely the best yogurt I've ever had!",
      image: "👩",
      type: "product",
    },
    {
      name: "Chisom Nwankwo",
      company: "Fitness Enthusiast",
      rating: 5,
      text: "Perfect protein content and zero artificial ingredients. This is my go-to post-workout snack. Highly recommended for anyone serious about their health!",
      image: "💪",
      type: "product",
    },
    {
      name: "Bello-thomsponn david",
      company: "Website developer",
      rating: 5,
      text: "The probiotics in Yovena Hub are real. My digestion has improved significantly. Natural ingredients that actually taste amazing!",
      image: "👨",
      type: "product",
    },
    {
      name: "Karim Al-Hassan",
      company: "Restaurant Owner",
      rating: 5,
      text: "We use Yovena Hub in our café. Customers love it! The quality is consistent and the flavors are unique. Best supplier partnership we've made!",
      image: "🍽️",
      type: "business",
    },
    {
      name: "Ada Okafor",
      company: "Mother of 2",
      rating: 5,
      text: "My kids ask for Yovena Hub every morning! Finally a yogurt that's healthy, delicious, and guilt-free. Thank you for quality!",
      image: "👩‍👧‍👦",
      type: "product",
    },
    {
      name: "Tunde Adeyemi",
      company: "Nutritionist",
      rating: 5,
      text: "I recommend Yovena Hub to all my clients. The nutritional profile is excellent - pure probiotics, calcium, and protein without the sugar crash.",
      image: "🥗",
      type: "business",
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: 5,
    message: "",
  })

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault()

    const reviewFormData = new FormData()
    reviewFormData.append("name", formData.name)
    reviewFormData.append("email", formData.email)
    reviewFormData.append("rating", formData.rating.toString())
    reviewFormData.append("message", formData.message)
    reviewFormData.append("review_type", "customer_review")

    try {
      const response = await fetch("https://formspree.io/f/xblpvpvk", {
        method: "POST",
        body: reviewFormData,
      })

      if (response.ok) {
        const newReview = {
          name: formData.name,
          company: "Valued Customer",
          rating: formData.rating,
          text: formData.message,
          image: "⭐",
          type: "product",
        }
        setReviews([newReview, ...reviews])
        setFormData({ name: "", email: "", rating: 5, message: "" })
        setShowForm(false)
        alert("Thank you for your review! We appreciate your feedback!")
      }
    } catch (error) {
      console.error("Error submitting review:", error)
      alert("Error submitting review. Please try again.")
    }
  }

  return (
    <section id="reviews" ref={ref} className="py-12 md:py-20 bg-card/30 relative overflow-hidden px-4 md:px-0">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-primary text-base md:text-lg font-semibold mb-4">Customer Reviews</p>
          <h2 className="text-2xl md:text-5xl font-bold">What Our Customers Say</h2>
          <p className="text-muted-foreground text-sm md:text-lg mt-4 max-w-2xl mx-auto">
            Real reviews from real customers who love Yovena Hub
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        {/* Add Review Button */}
        <div className="text-center mb-8 md:mb-12">
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 md:px-8 py-2.5 md:py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 text-sm md:text-base"
          >
            {showForm ? "Cancel" : "Share Your Experience"}
          </button>
        </div>

        {/* Review Form */}
        {showForm && (
          <div className="mb-12 p-4 md:p-8 bg-background rounded-xl border border-border animate-fade-in-down">
            <h3 className="text-lg md:text-2xl font-bold mb-4 md:mb-6">Write a Review</h3>
            <form onSubmit={handleSubmitReview} className="space-y-3 md:space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm md:text-base"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm md:text-base"
                  required
                />
              </div>

              <div>
                <label className="block text-xs md:text-sm font-medium mb-2">Rating</label>
                <div className="flex gap-2 flex-wrap">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: num })}
                      className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg font-semibold transition-all text-xs md:text-sm ${
                        formData.rating === num
                          ? "bg-primary text-primary-foreground"
                          : "bg-card border border-border hover:border-primary"
                      }`}
                    >
                      {"⭐".repeat(num)}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                placeholder="Tell us about your experience with Yo and More..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3 md:px-4 py-2 md:py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none text-sm md:text-base"
                rows={4}
                required
              />

              <button
                type="submit"
                className="w-full py-2 md:py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all text-sm md:text-base"
              >
                Submit Review
              </button>
            </form>
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className={`group p-6 md:p-8 bg-background rounded-xl border border-border hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-500 transform hover:scale-105 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Type badge */}
              <div className="mb-3">
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full inline-block ${
                    review.type === "business" ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"
                  }`}
                >
                  {review.type === "business" ? "Business" : "Customer"}
                </span>
              </div>

              {/* Rating stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-lg">
                    ⭐
                  </span>
                ))}
              </div>

              {/* Review text */}
              <p className="text-muted-foreground leading-relaxed mb-6 italic break-words">"{review.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-lg flex-shrink-0">
                  {review.image}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-xs md:text-sm truncate">{review.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{review.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reviews CTA */}
        <div className="mt-12 md:mt-16 p-6 md:p-8 bg-primary/5 rounded-2xl border border-primary/20 text-center">
          <p className="text-base md:text-lg mb-4">
            <span className="font-semibold">Join our community of satisfied customers!</span> Your feedback helps us
            improve and serve you better.
          </p>
          <div className="flex gap-4 md:gap-8 justify-center flex-wrap">
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary">4.9/5</p>
              <p className="text-xs md:text-sm text-muted-foreground">Average Rating</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary">11K+</p>
              <p className="text-xs md:text-sm text-muted-foreground">Happy Customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
