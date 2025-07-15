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
            <h1 className="font-jaini text-5xl md:text-7xl text-[#D5451B] mb-6">Serenity Yoga</h1>
            <p className="font-spartan text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Where Energy Meets Purpose
            </p>
            <p className="font-spartan text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
              Join us on a journey of mindfulness, strength, and tranquility. Discover the transformative power of yoga
              in our serene studio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan px-8 py-3">
                Start Your Journey
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#FF9B45] text-[#D5451B] hover:bg-orange-50 font-spartan px-8 py-3 bg-transparent"
              >
                View Schedule
              </Button>
            </div>
          </SmoothReveal>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-4">Why Choose Serenity Yoga?</h2>
            <p className="font-spartan text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the perfect blend of traditional wisdom and modern wellness
            </p>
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
                    Connect with your inner self through guided meditation and breathwork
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
                    Learn from certified yoga teachers with years of experience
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
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">Holistic Wellness</h3>
                  <p className="font-spartan text-gray-600">
                    Nurture your body, mind, and spirit in our peaceful environment
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* Classes Preview */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-4">Popular Classes</h2>
            <p className="font-spartan text-lg text-gray-600">Find the perfect class for your journey</p>
          </SmoothReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SmoothReveal delay={100}>
              <Card className="bg-white border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200">Beginner</Badge>
                    <Clock className="h-5 w-5 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-2">Hatha Yoga</h3>
                  <p className="font-spartan text-gray-600 mb-4">
                    Gentle poses and breathing exercises perfect for beginners
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    60 minutes
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="bg-white border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-red-100 text-[#D5451B] hover:bg-red-200">Intermediate</Badge>
                    <Clock className="h-5 w-5 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-2">Vinyasa Flow</h3>
                  <p className="font-spartan text-gray-600 mb-4">
                    Dynamic sequences that build strength and flexibility
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    75 minutes
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="bg-white border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200">All Levels</Badge>
                    <Clock className="h-5 w-5 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-2">Restorative Yoga</h3>
                  <p className="font-spartan text-gray-600 mb-4">
                    Deep relaxation and stress relief through supported poses
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    90 minutes
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>

          <SmoothReveal className="text-center mt-12" delay={400}>
            <Link href="/schedule">
              <Button className="bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan px-8 py-3">
                View Full Schedule
              </Button>
            </Link>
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
