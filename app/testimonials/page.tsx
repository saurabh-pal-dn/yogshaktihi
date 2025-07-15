import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Star, Quote, Phone, Mail, MapPin } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { SmoothReveal } from "@/components/smooth-reveal"

export default function TestimonialsPage() {
  const testimonials = [
      {
        name: "Jennifer Martinez",
        role: "Marketing Manager",
        image: "/placeholder.svg?height=100&width=100",
        rating: 5,
        text: "Serenity Yoga has completely transformed my life. Sarah's classes are incredibly nurturing, and I've found a peace I never knew existed. The community here is like a second family.",
        class: "Vinyasa Flow",
      },
      {
        name: "David Kim",
        role: "Software Engineer",
        image: "/placeholder.svg?height=100&width=100",
        rating: 5,
        text: "As someone who sits at a desk all day, yoga has been a game-changer for my physical and mental health. Michael's restorative classes help me unwind after stressful days.",
        class: "Restorative Yoga",
      },
      {
        name: "Lisa Thompson",
        role: "New Mother",
        image: "/placeholder.svg?height=100&width=100",
        rating: 5,
        text: "Emma's prenatal classes were a blessing during my pregnancy. Now I bring my baby to the family yoga sessions. It's wonderful to share this practice with my little one.",
        class: "Prenatal & Family Yoga",
      },
      {
        name: "Robert Chen",
        role: "Retired Teacher",
        image: "/placeholder.svg?height=100&width=100",
        rating: 5,
        text: "At 65, I thought I was too old to start yoga. The instructors here made me feel welcome and helped me modify poses for my needs. I feel stronger and more flexible than I have in years.",
        class: "Gentle Hatha",
      },
      {
        name: "Amanda Rodriguez",
        role: "College Student",
        image: "/placeholder.svg?height=100&width=100",
        rating: 5,
        text: "The meditation workshops have helped me manage stress and anxiety during my studies. The techniques I've learned here have improved my focus and overall well-being.",
        class: "Meditation Circle",
      },
      {
        name: "Mark Johnson",
        role: "Business Owner",
        image: "/placeholder.svg?height=100&width=100",
        rating: 5,
        text: "I was skeptical about yoga at first, but the power yoga classes have given me incredible strength and flexibility. The mental clarity I've gained has improved my business decisions too.",
        class: "Power Yoga",
      },
      {
        name: "Sarah Williams",
        role: "Nurse",
        image: "/placeholder.svg?height=100&width=100",
        rating: 5,
        text: "Working in healthcare is demanding, both physically and emotionally. The yin yoga classes help me release tension and find balance. This studio is my sanctuary.",
        class: "Yin Yoga",
      },
      {
        name: "Carlos Mendez",
        role: "Artist",
        image: "/placeholder.svg?height=100&width=100",
        rating: 5,
        text: "The creative energy in this space is incredible. Yoga has enhanced my artistic practice and helped me connect with my creativity on a deeper level. The community here inspires me daily.",
        class: "Morning Flow",
      },
    ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-red-50">
      <Navigation />

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
          <div className="text-center mb-16">
            <h1 className="font-spartan text-4xl md:text-5xl font-light text-red-800 mb-6">What Our Students Say</h1>
            <p className="text-xl text-orange-600 max-w-3xl mx-auto leading-relaxed">
              Hear from our amazing community of practitioners who have found peace, strength, and transformation through
              yoga at Serenity Yoga.
            </p>
          </div>

          {/* Stats Section */}
          <section className="mb-16 bg-white/50 rounded-lg p-8">
            <SmoothReveal delay={100}>
              <div className="grid md:grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-3xl font-light text-red-800 mb-2">100% Assured</div>
                    <div className="text-orange-600">Serving Community</div>
                  </div>
                  <div>
                    <div className="text-3xl font-light text-red-800 mb-2">4.9/5</div>
                    <div className="text-orange-600">Average Rating</div>
                  </div>
                  <div>
                    <div className="text-3xl font-light text-red-800 mb-2">95%</div>
                    <div className="text-orange-600">Would Recommend</div>
                  </div>
              </div>
            </SmoothReveal>

          </section>

          {/* Testimonials Grid */}
          <section className="mb-16">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <SmoothReveal delay={100}>
                <Card key={index} className="border-orange-100 bg-white/80 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4 object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-red-800">{testimonial.name}</h3>
                        <p className="text-sm text-orange-600">{testimonial.role}</p>
                      </div>
                    </div>

                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    <div className="relative mb-4">
                      <Quote className="h-6 w-6 text-orange-300 absolute -top-2 -left-1" />
                      <p className="text-orange-600 pl-6 italic">"{testimonial.text}"</p>
                    </div>

                    <div className="text-xs text-orange-500 font-medium">Favorite Class: {testimonial.class}</div>
                  </CardContent>
                </Card>
                </SmoothReveal>
              ))}
            </div>
          </section>


          {/* Review Form CTA */}
          <section className="mt-16 text-center">
            <SmoothReveal delay={300}>
            <Card className="border-orange-100 bg-white/80 max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="font-spartan text-2xl font-light text-red-800 mb-4">Share Your Experience</h3>
                <p className="text-orange-600 mb-6">
                  Have you practiced with us? We'd love to hear about your journey and how yoga has impacted your life.
                </p>
                <Button className="bg-red-600 hover:bg-red-700 text-white">Leave a Review</Button>
              </CardContent>
            </Card>
            </SmoothReveal>
          </section>
      </div>
      
      
      

      


      {/* Footer */}
      <footer className="bg-[#D5451B] text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="flex justify-between space-x-10 mb-4">
            <div className="flex-1">
              <div>
                <Leaf className="h-6 w-6" />
                <span className="font-league font-extrabold text-xl">Yog</span>
                <span className="font-jaini text-xl font-light">Shaktihi</span>
              </div>
              <p className="text-orange-100">Where Energy Meets Purpose</p>
            </div>
            <div className="flex-2">
              <h3 className="text-lg font-medium mb-4">Contact Info</h3>
              <div className="space-y-2 text-orange-100">
                <p>＠yogshaktihi</p>
                <p>📞 +91 76685 10005</p>
                <p>✉️ info@yogshaktihi.in</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
