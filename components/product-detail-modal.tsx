"use client"

import { useState, useEffect } from "react"
import { X, Star, MessageCircle } from "lucide-react"

export default function ProductDetailModal({ product, onClose }) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [reviewText, setReviewText] = useState("")
  const [reviewerName, setReviewerName] = useState("")
  const [reviewerEmail, setReviewerEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")

  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [])

  const handleSubmitReview = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("https://formspree.io/f/xyzbrqzn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_name: product.name,
          reviewer_name: reviewerName,
          reviewer_email: reviewerEmail,
          rating: rating,
          review_text: reviewText,
          review_type: "product_review",
        }),
      })

      if (response.ok) {
        setSubmitMessage("Review submitted successfully!")
        setRating(0)
        setReviewText("")
        setReviewerName("")
        setReviewerEmail("")
        setTimeout(() => setSubmitMessage(""), 3000)
      }
    } catch (error) {
      console.error("Error submitting review:", error)
      setSubmitMessage("Error submitting review. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-0 md:p-4">
      <div className="bg-card rounded-t-2xl md:rounded-2xl max-w-2xl w-full max-h-[90vh] md:max-h-[85vh] overflow-y-auto relative border border-border/50 border-b-0 md:border-b">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-secondary/50 hover:bg-secondary rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 md:gap-6 md:p-8">
          {/* Image section */}
          <div className="flex flex-col">
            <div className="rounded-xl overflow-hidden mb-4 h-48 md:h-80 lg:h-96">
              <img src={product.image || "/placeholder.svg"} alt={product.alt} className="w-full h-full object-cover" />
            </div>
            <h2 className="text-lg md:text-2xl lg:text-3xl font-bold break-words">{product.name}</h2>
            <p className="text-primary text-xs md:text-sm font-semibold capitalize mt-2">{product.category}</p>
          </div>

          {/* Description and review section */}
          <div className="flex flex-col">
            <div className="mb-4 md:mb-6">
              <h3 className="text-sm md:text-lg font-bold mb-2 md:mb-3">About This Product</h3>
              <p className="text-muted-foreground text-xs md:text-sm leading-relaxed break-words">
                {product.description}
              </p>
            </div>

            <a
              href={`https://wa.me/2347014591929?text=Hi!%20I%20would%20like%20to%20order%20${encodeURIComponent(product.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mb-4 py-2 md:py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2 text-sm md:text-base"
            >
              <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
              Order Now on WhatsApp
            </a>

            {/* Review form */}
            <div className="flex-1 flex flex-col">
              <h3 className="text-sm md:text-lg font-bold mb-3 md:mb-4">Leave a Review</h3>
              <form onSubmit={handleSubmitReview} className="space-y-2 md:space-y-3 flex flex-col flex-1">
                {/* Name input */}
                <div>
                  <label className="block text-xs md:text-sm font-medium mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="w-full px-2 md:px-4 py-1.5 md:py-2 bg-secondary/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-xs md:text-sm"
                    placeholder="Your name"
                  />
                </div>

                {/* Email input */}
                <div>
                  <label className="block text-xs md:text-sm font-medium mb-1">Your Email</label>
                  <input
                    type="email"
                    required
                    value={reviewerEmail}
                    onChange={(e) => setReviewerEmail(e.target.value)}
                    className="w-full px-2 md:px-4 py-1.5 md:py-2 bg-secondary/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-xs md:text-sm"
                    placeholder="Your email"
                  />
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-xs md:text-sm font-medium mb-1.5">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="transition-transform transform hover:scale-110"
                      >
                        <Star
                          className={`w-4 h-4 md:w-5 md:h-5 ${
                            star <= (hoverRating || rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-muted-foreground"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Review text */}
                <div className="flex-1 flex flex-col">
                  <label className="block text-xs md:text-sm font-medium mb-1">Your Review</label>
                  <textarea
                    required
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full px-2 md:px-4 py-1.5 md:py-2 bg-secondary/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-xs md:text-sm flex-1 resize-none"
                    placeholder="Share your thoughts..."
                    rows={2}
                  />
                </div>

                {/* Submit message */}
                {submitMessage && (
                  <p
                    className={`text-xs md:text-sm ${submitMessage.includes("successfully") ? "text-green-400" : "text-red-400"}`}
                  >
                    {submitMessage}
                  </p>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-1.5 md:py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xs md:text-sm mt-auto"
                >
                  {isSubmitting ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
