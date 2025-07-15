import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Heart, Users, Award, Phone, Mail, MapPin } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { SmoothReveal } from "@/components/smooth-reveal"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-red-50">
      <Navigation />

      {/* Hero Section */}

      <div className="text-center mb-16 mt-10">
          <SmoothReveal className="text-center">
          <h1 className="font-spartan text-4xl md:text-5xl font-light text-red-800 mb-6">About Yogshaktihi</h1>
          <p className="text-xl text-orange-600 max-w-3xl mx-auto leading-relaxed">
            A space to reconnect, rebalance, and rediscover yourself.
          </p>
        </SmoothReveal>

      </div>

      {/* Our Story */}
      <section className="mb-16">
          <SmoothReveal className="text-center mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-spartan text-3xl font-light text-red-800 mb-6">Our Story</h2>
                <div className="space-y-4 text-orange-600">
                  <p>
                    Yogshaktihi was born out of a deeply personal journey. As a fashion model living in a fast-paced, demanding world, I often found myself overwhelmed and disconnected. It was through the practice of yoga that I discovered a sense of grounding - physically, emotionally, and spiritually. Yoga gave me strength, peace, and clarity. It helped me navigate the chaos, stay centered, and live with more intention. I created Yogshaktihi to share this transformative experience with others to build a community where we move beyond appearances and truly connect with ourselves.
                  </p>
                  <p>
                    Here at Yogshaktihi, we focus not just on flexibility or fitness, but on mindful movement, breath, and inner awareness. There's no pressure to perform - just space to be real, present, and supported.
                  </p>
                  <p>
                    Whether you're brand new to yoga or deepening your practice, you're welcome here. If you're seeking balance, calm, or a deeper connection to yourself, this is your place.
                  </p>
                  <p>
                  Let's journey inward together.
                  </p>
                  <p>
                  Thank you for being here. Namaste. 🙏
                  </p>
                </div>
              </div>
              <div className="bg-white/80 rounded-lg p-8">
                <img
                  src="/placeholder.svg?height=400&width=500"
                  alt="Yoga studio interior"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            </div>
          </SmoothReveal>
        </section>



      

      {/* Our Philosophy */}

      <section className="mb-16 bg-white/50 rounded-lg p-8">
          <SmoothReveal className="text-center mb-16">
          <h2 className="font-spartan text-3xl font-light text-red-800 mb-6 text-center">Our Philosophy</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-orange-100 bg-white/80">
              <CardContent className="p-6">
                <h3 className="text-xl font-medium text-red-800 mb-3">Mindful Movement</h3>
                <p className="text-orange-600">
                  Every pose is an opportunity to connect with your breath and be present in the moment.
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-white/80">
              <CardContent className="p-6">
                <h3 className="text-xl font-medium text-red-800 mb-3">Inclusive Community</h3>
                <p className="text-orange-600">
                  Yoga is for everyone, regardless of age, experience level, or physical ability.
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-white/80">
              <CardContent className="p-6">
                <h3 className="text-xl font-medium text-red-800 mb-3">Holistic Wellness</h3>
                <p className="text-orange-600">
                  We nurture the mind, body, and spirit through integrated wellness practices.
                </p>
              </CardContent>
            </Card>
          </div>
          </SmoothReveal>
        </section>


     

      {/* Meet Our Instructors */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-6">Meet Our Instructors</h2>
          </SmoothReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SmoothReveal delay={100}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/placeholder.svg?height=200&width=200"
                    alt="Priya Singh"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">Priya</h3>
                  <p className="text-orange-600 mb-3">Founder & Yoga Instructor</p>
                  <p className="text-sm text-orange-600">
                    RYT-500, Specializes in Ashtanga, Vinyasa, Free Body Movements, Pranayama & Meditation
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/placeholder.svg?height=200&width=200"
                    alt="Gaurav"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">Gaurav</h3>
                  <p className="text-orange-600 mb-3">Yoga Instructor</p>
                  <p className="text-sm text-orange-600">
                    Specializes in Hatha Yoga, Handstand, Strength, Flexibility, Balance & Sound Healing Sessions with 10+ years of experience
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/placeholder.svg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">Harshita</h3>
                  <p className="text-orange-600 mb-3">Yoga Instructor</p>
                  <p className="text-sm text-orange-600">
                    RYT-500, Specializes in Ashtanga, Vinyasa & Prenatal Yoga
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/placeholder.svg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">Anamika</h3>
                  <p className="text-orange-600 mb-3">Yoga Instructor</p>
                  <p className="text-sm text-orange-600">
                    RYT-500, Specializes in Ashtanga, Vinyasa & Prenatal Yoga
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/placeholder.svg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">Manhasa</h3>
                  <p className="text-orange-600 mb-3">Yoga Instructor</p>
                  <p className="text-sm text-orange-600">
                    RYT-500, Specializes in Ashtanga, Vinyasa & Sound Healing Sessions
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/placeholder.svg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">Deep</h3>
                  <p className="text-orange-600 mb-3">Yoga Instructor</p>
                  <p className="text-sm text-orange-600">
                    RYT-200, Focuses on Hatha, Vinyasa & Ashtanga
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/placeholder.svg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">Aanal</h3>
                  <p className="text-orange-600 mb-3">Yoga Instructor</p>
                  <p className="text-sm text-orange-600">
                    RYT-200, Focuses on Hatha, Vinyasa & Ashtanga
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/placeholder.svg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">Virat</h3>
                  <p className="text-orange-600 mb-3">Yoga Instructor</p>
                  <p className="text-sm text-orange-600">
                    Masters in Yoga and RYT-200, Focuses on Ashtanga Vinyasa & Therapeutic Sessions
                  </p>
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
