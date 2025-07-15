import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Heart, Users, Clock, Star, Phone, Mail, MapPin } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { SmoothReveal } from "@/components/smooth-reveal"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center">
            <h1 className="font-spartan text-5xl md:text-6xl font-light text-red-800 mb-6">Where Energy Meets Purpose</h1>
            <p className="text-xl text-orange-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              A space to reconnect, rebalance, and rediscover yourself.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="outline"
                className="border-[#FF9B45] text-[#D5451B] hover:orange-50 font-spartan px-8 py-3 bg-transparent"
              >
              <Link href="/schedule">Learn More</Link>
              </Button>
            </div>
          </SmoothReveal>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-4">Why Choose YogShaktihi?</h2>
          </SmoothReveal>

          <div className="grid md:grid-cols-3 gap-8">
            <SmoothReveal delay={100}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="h-8 w-8 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">Mindful Practice</h3>
                  <p className="font-spartan text-gray-600">
                    Where movement meets mindfulness.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="h-8 w-8 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">Expert Instructors</h3>
                  <p className="font-spartan text-gray-600">
                    Learn from certified yoga teachers with years of experience and passion for wellness.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Leaf className="h-8 w-8 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">Peronal Guidance</h3>
                  <p className="font-spartan text-gray-600">
                    Come as you are, grow at your pace. Join as per your suitable time in flexible batches.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <SmoothReveal>
            <h2 className="font-spartan text-3xl font-light text-red-800 mb-6">Ready to Begin Your Journey?</h2>
          </SmoothReveal>
          <SmoothReveal delay={200}>
            <p className="text-lg text-orange-600 mb-8 max-w-xl mx-auto">
              Join our welcoming community and discover the peace and strength that yoga brings to your life.
            </p>
            <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white">
              <Link href="/schedule">Get Started Today</Link>
            </Button>
          </SmoothReveal>

        </div>
      </section>
      

      {/* Testimonial Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SmoothReveal>
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-12">What Our Students Say</h2>
          </SmoothReveal>

          <SmoothReveal delay={200}>
            <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-red-50">
              <CardContent className="p-8">
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-[#FF9B45] fill-current" />
                  ))}
                </div>
                <blockquote className="font-spartan text-xl text-gray-700 mb-6 italic">
                  "Serenity Yoga has transformed my life. The instructors are amazing, and the community is so
                  welcoming. I've found peace and strength I never knew I had."
                </blockquote>
                <cite className="font-spartan text-[#D5451B] font-semibold">— Sarah Johnson</cite>
              </CardContent>
            </Card>
          </SmoothReveal>

          <SmoothReveal className="mt-8" delay={400}>
            <Link href="/testimonials">
              <Button
                variant="outline"
                className="border-[#FF9B45] text-[#D5451B] hover:bg-orange-50 font-spartan bg-transparent"
              >
                Read More Reviews
              </Button>
            </Link>
          </SmoothReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#D5451B] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-8 w-8 text-[#FF9B45]" />
                <span className="font-jaini text-2xl">Serenity Yoga</span>
              </div>
              <p className="font-spartan text-orange-100">
                Where Energy Meets Purpose. Join us on a journey of mindfulness and transformation.
              </p>
            </div>

            <div>
              <h3 className="font-spartan text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 font-spartan text-orange-100">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-[#FF9B45]" />
                  123 Wellness Street, Peaceful City, PC 12345
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-2 text-[#FF9B45]" />
                  (555) 123-YOGA
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-2 text-[#FF9B45]" />
                  hello@serenityyoga.com
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-spartan text-lg font-semibold mb-4">Studio Hours</h3>
              <div className="space-y-1 font-spartan text-orange-100">
                <div>Monday - Friday: 6:00 AM - 9:00 PM</div>
                <div>Saturday: 7:00 AM - 7:00 PM</div>
                <div>Sunday: 8:00 AM - 6:00 PM</div>
              </div>
            </div>
          </div>

          <div className="border-t border-red-400 mt-8 pt-8 text-center font-spartan text-orange-100">
            <p>&copy; 2024 Serenity Yoga. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
