import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Heart, Users, Award, Phone, Mail, MapPin } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { SmoothReveal } from "@/components/smooth-reveal"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center">
            <h1 className="font-spartan text-5xl md:text-6xl font-bold text-[#D5451B] mb-6">About Us</h1>
            <p className="font-spartan text-xl text-gray-700 max-w-3xl mx-auto">
              Discover the story behind Serenity Yoga and our commitment to your wellness journey
            </p>
          </SmoothReveal>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-6">Our Story</h2>
            <div className="space-y-6 font-spartan text-lg text-gray-700 text-left">
              <p>
                Founded in 2015, Serenity Yoga began as a small community studio with a big vision: to create a
                sanctuary where people could find peace, strength, and connection in their daily lives.
              </p>
              <p>
                Our founder, Maya Patel, discovered yoga during a challenging period in her corporate career. The
                transformative power of the practice inspired her to leave the business world and dedicate her life to
                sharing yoga's healing benefits with others.
              </p>
              <p>
                Today, Serenity Yoga has grown into a thriving community of practitioners from all walks of life. We
                believe that yoga is not just about physical postures—it's a holistic practice that nurtures the body,
                calms the mind, and nourishes the spirit.
              </p>
            </div>
          </SmoothReveal>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-6">Our Philosophy</h2>
            <p className="font-spartan text-lg text-gray-600 max-w-2xl mx-auto">
              We believe in the transformative power of yoga to heal, strengthen, and inspire
            </p>
          </SmoothReveal>

          <div className="grid md:grid-cols-3 gap-8">
            <SmoothReveal delay={100}>
              <Card className="bg-white border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="h-8 w-8 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">Compassionate Practice</h3>
                  <p className="font-spartan text-gray-600">
                    We approach every practice with kindness, understanding that each person's journey is unique
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="bg-white border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="h-8 w-8 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">Inclusive Community</h3>
                  <p className="font-spartan text-gray-600">
                    Our studio welcomes practitioners of all levels, backgrounds, and abilities
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="bg-white border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Leaf className="h-8 w-8 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">Holistic Wellness</h3>
                  <p className="font-spartan text-gray-600">
                    We focus on the complete well-being of body, mind, and spirit through integrated practices
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* Meet Our Instructors */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-6">Meet Our Instructors</h2>
            <p className="font-spartan text-lg text-gray-600">
              Our experienced teachers are here to guide you on your yoga journey
            </p>
          </SmoothReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SmoothReveal delay={100}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="font-spartan text-2xl font-bold text-[#D5451B]">MP</span>
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-2">Maya Patel</h3>
                  <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200 mb-3">
                    Founder & Lead Instructor
                  </Badge>
                  <p className="font-spartan text-gray-600 text-sm mb-4">
                    500-hour RYT with 15 years of experience in Hatha and Vinyasa yoga
                  </p>
                  <div className="flex justify-center">
                    <Award className="h-5 w-5 text-[#FF9B45]" />
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="font-spartan text-2xl font-bold text-[#D5451B]">JL</span>
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-2">James Liu</h3>
                  <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200 mb-3">Vinyasa Specialist</Badge>
                  <p className="font-spartan text-gray-600 text-sm mb-4">
                    200-hour RYT specializing in dynamic flow sequences and strength building
                  </p>
                  <div className="flex justify-center">
                    <Award className="h-5 w-5 text-[#FF9B45]" />
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="font-spartan text-2xl font-bold text-[#D5451B]">SK</span>
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-2">Sarah Kim</h3>
                  <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200 mb-3">Restorative Expert</Badge>
                  <p className="font-spartan text-gray-600 text-sm mb-4">
                    300-hour RYT focused on therapeutic yoga and stress relief practices
                  </p>
                  <div className="flex justify-center">
                    <Award className="h-5 w-5 text-[#FF9B45]" />
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SmoothReveal>
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-6">Ready to Begin Your Journey?</h2>
            <p className="font-spartan text-lg text-gray-600 mb-8">
              Join our welcoming community and discover the transformative power of yoga
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan px-8 py-3">
                Book Your First Class
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#FF9B45] text-[#D5451B] hover:bg-orange-50 font-spartan px-8 py-3 bg-transparent"
              >
                Contact Us
              </Button>
            </div>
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
