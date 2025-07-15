import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, ArrowLeft } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-red-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-orange-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-orange-600" />
              <span className="font-league font-extrabold text-2xl text-red-800">Yog</span>
              <span className="font-jaini text-2xl font-light text-red-800">Shaktihi</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-red-700 hover:text-orange-600 transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-red-700 hover:text-orange-600 transition-colors font-medium">
                About
              </Link>
              <Link href="/schedule" className="text-red-700 hover:text-orange-600 transition-colors">
                Schedule
              </Link>
              <Link href="/testimonials" className="text-red-700 hover:text-orange-600 transition-colors">
                Testimonials
              </Link>
              <Link href="/contact" className="text-red-700 hover:text-orange-600 transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <Button asChild variant="ghost" className="mb-8 text-orange-600 hover:text-orange-700">
          <Link href="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="font-spartan text-4xl md:text-5xl font-light text-red-800 mb-6">About Yogshaktihi</h1>
          <p className="text-xl text-orange-600 max-w-3xl mx-auto leading-relaxed">
            A space to reconnect, rebalance, and rediscover yourself.
          </p>
        </div>

        {/* Our Story */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-spartan text-3xl font-light text-red-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-orange-600">
                <p>
                  Yogshaktihi was born out of a deeply personal journey. As a fashion model living in a fast-paced, demanding world, I often found myself overwhelmed and disconnected. It was through the practice of yoga that I discovered a sense of grounding — physically, emotionally, and spiritually. Yoga gave me strength, peace, and clarity. It helped me navigate the chaos, stay centered, and live with more intention. I created Yogshaktihi to share this transformative experience with others — to build a community where we move beyond appearances and truly connect with ourselves.
                </p>
                <p>
                  Here at Yogshaktihi, we focus not just on flexibility or fitness, but on mindful movement, breath, and inner awareness. There's no pressure to perform — just space to be real, present, and supported.
                </p>
                <p>
                  Whether you're brand new to yoga or deepening your practice, you're welcome here. If you're seeking balance, calm, or a deeper connection to yourself, this is your place.
                </p>
                <p>
                Let's journey inward — together.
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
        </section>

        {/* Our Philosophy */}
        <section className="mb-16 bg-white/50 rounded-lg p-8">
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
        </section>

        {/* Meet Our Instructors */}
        <section className="mb-16">
          <h2 className="font-spartan text-3xl font-light text-red-800 mb-12 text-center">Meet Our Instructors</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                  Masters in Yoga and RYT-200, Focuses on Ashtanga Vinyasa & Therapeutic Sessions
                </p>
              </CardContent>
            </Card>

          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-red-800 text-white py-12 px-4">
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
                <p>＠ yogshaktihi</p>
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
