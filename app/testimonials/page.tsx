import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Star, Quote, Phone, Mail, MapPin } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { SmoothReveal } from "@/components/smooth-reveal"

export default function TestimonialsPage() {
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
          </section>

          {/* Testimonials Grid */}
          <section className="mb-16">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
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
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center bg-white/50 rounded-lg p-12">
            <SmoothReveal delay={300}>
        
            <h2 className="font-spartan text-3xl font-light text-red-800 mb-6">Ready to Start Your Journey?</h2>
            <p className="text-lg text-orange-600 mb-8 max-w-2xl mx-auto">
              Join our community of practitioners and discover the transformative power of yoga. Your first class is
              always welcome, and we're here to support you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white">
                <Link href="/schedule">View Schedule</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-red-600 text-red-600 hover:bg-orange-50 bg-transparent"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
            </SmoothReveal delay={300}>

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
      
      
      

      {/* Featured Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SmoothReveal delay={100}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-[#FF9B45] fill-current" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-[#FF9B45] mb-4" />
                  <blockquote className="font-spartan text-gray-700 mb-6 italic">
                    "Serenity Yoga has completely transformed my life. I came here stressed and anxious, but through
                    Maya's gentle guidance, I've found inner peace and strength I never knew existed."
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mr-4">
                      <span className="font-spartan font-bold text-[#D5451B]">SJ</span>
                    </div>
                    <div>
                      <cite className="font-spartan font-semibold text-[#D5451B] not-italic">Sarah Johnson</cite>
                      <p className="font-spartan text-sm text-gray-500">Member for 2 years</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-[#FF9B45] fill-current" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-[#FF9B45] mb-4" />
                  <blockquote className="font-spartan text-gray-700 mb-6 italic">
                    "As a beginner, I was nervous about starting yoga. The instructors here are so welcoming and
                    patient. I've gained flexibility, strength, and most importantly, confidence."
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mr-4">
                      <span className="font-spartan font-bold text-[#D5451B]">MR</span>
                    </div>
                    <div>
                      <cite className="font-spartan font-semibold text-[#D5451B] not-italic">Michael Rodriguez</cite>
                      <p className="font-spartan text-sm text-gray-500">Member for 8 months</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-[#FF9B45] fill-current" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-[#FF9B45] mb-4" />
                  <blockquote className="font-spartan text-gray-700 mb-6 italic">
                    "The community at Serenity Yoga is incredible. It's more than just a workout - it's a sanctuary
                    where I can disconnect from the world and reconnect with myself."
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mr-4">
                      <span className="font-spartan font-bold text-[#D5451B]">EC</span>
                    </div>
                    <div>
                      <cite className="font-spartan font-semibold text-[#D5451B] not-italic">Emily Chen</cite>
                      <p className="font-spartan text-sm text-gray-500">Member for 1 year</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={400}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-[#FF9B45] fill-current" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-[#FF9B45] mb-4" />
                  <blockquote className="font-spartan text-gray-700 mb-6 italic">
                    "After a back injury, I thought my active days were over. The therapeutic yoga classes here have not
                    only helped me heal but made me stronger than before."
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mr-4">
                      <span className="font-spartan font-bold text-[#D5451B]">DT</span>
                    </div>
                    <div>
                      <cite className="font-spartan font-semibold text-[#D5451B] not-italic">David Thompson</cite>
                      <p className="font-spartan text-sm text-gray-500">Member for 3 years</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={500}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-[#FF9B45] fill-current" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-[#FF9B45] mb-4" />
                  <blockquote className="font-spartan text-gray-700 mb-6 italic">
                    "The prenatal yoga classes were a blessing during my pregnancy. Sarah's expertise and care made me
                    feel safe and supported throughout my journey."
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mr-4">
                      <span className="font-spartan font-bold text-[#D5451B]">LW</span>
                    </div>
                    <div>
                      <cite className="font-spartan font-semibold text-[#D5451B] not-italic">Lisa Wang</cite>
                      <p className="font-spartan text-sm text-gray-500">Member for 6 months</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={600}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-[#FF9B45] fill-current" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-[#FF9B45] mb-4" />
                  <blockquote className="font-spartan text-gray-700 mb-6 italic">
                    "I've been practicing yoga for years, but the advanced classes here have taken my practice to new
                    heights. James pushes us just the right amount while keeping it fun."
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mr-4">
                      <span className="font-spartan font-bold text-[#D5451B]">AP</span>
                    </div>
                    <div>
                      <cite className="font-spartan font-semibold text-[#D5451B] not-italic">Alex Parker</cite>
                      <p className="font-spartan text-sm text-gray-500">Member for 4 years</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-6">Transformation Stories</h2>
            <p className="font-spartan text-lg text-gray-600">Real stories of healing, growth, and discovery</p>
          </SmoothReveal>

          <div className="space-y-12">
            <SmoothReveal delay={100}>
              <Card className="bg-white border-orange-200">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row items-start gap-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-spartan text-2xl font-bold text-[#D5451B]">JM</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <h3 className="font-spartan text-xl font-semibold text-[#D5451B]">Jessica Martinez</h3>
                        <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200">Weight Loss Journey</Badge>
                      </div>
                      <p className="font-spartan text-gray-700 mb-4">
                        "I started coming to Serenity Yoga as part of my weight loss journey, but I gained so much more
                        than I expected. Over the past 18 months, I've not only lost 40 pounds but discovered a love for
                        movement and mindfulness. The supportive community here celebrated every small victory with me,
                        and now I'm training to become an instructor myself!"
                      </p>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>Member since 2022 • Lost 40 lbs • Now in Teacher Training</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="bg-white border-orange-200">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row items-start gap-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-spartan text-2xl font-bold text-[#D5451B]">RK</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <h3 className="font-spartan text-xl font-semibold text-[#D5451B]">Robert Kim</h3>
                        <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200">Stress Management</Badge>
                      </div>
                      <p className="font-spartan text-gray-700 mb-4">
                        "As a high-stress executive, I was skeptical about yoga at first. But after just a few weeks of
                        evening classes, I noticed significant improvements in my sleep, focus, and overall well-being.
                        The meditation techniques I learned here have become essential tools for managing work pressure.
                        My family says I'm a completely different person - calmer and more present."
                      </p>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>Member since 2021 • Reduced stress levels • Better work-life balance</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="bg-white border-orange-200">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row items-start gap-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-spartan text-2xl font-bold text-[#D5451B]">MG</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <h3 className="font-spartan text-xl font-semibold text-[#D5451B]">Maria Gonzalez</h3>
                        <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200">Chronic Pain Relief</Badge>
                      </div>
                      <p className="font-spartan text-gray-700 mb-4">
                        "After years of chronic back pain from a car accident, I had tried everything - physical
                        therapy, medications, you name it. The gentle therapeutic yoga classes here, combined with
                        Sarah's expertise in restorative practices, have given me my life back. I'm now pain-free most
                        days and have tools to manage flare-ups when they occur."
                      </p>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>Member since 2020 • 90% pain reduction • Medication-free</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
        </div>
      </section>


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
