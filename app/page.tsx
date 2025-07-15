import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Heart, Users, Calendar } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-red-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-orange-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-orange-600" />
              <span className="font-league font-bold text-2xl text-red-800">Yog</span> <span className="font-jaini text-2xl font-light text-red-800">Shaktihi</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-red-700 hover:text-orange-600 transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-red-700 hover:text-orange-600 transition-colors">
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

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="font-spartan text-5xl md:text-6xl font-light text-red-800 mb-6">Where Energy Meets Purpose</h1>
          <p className="text-xl text-orange-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            A space to reconnect, rebalance, and rediscover yourself.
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
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <h2 className="font-spartan text-3xl font-light text-center text-red-800 mb-12">Why Choose YogShaktihi</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-orange-100 bg-white/80">
              <CardContent className="p-8 text-center">
                <Heart className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-red-800 mb-3">Mindful Practice</h3>
                <p className="text-orange-600">
                  Where movement meets mindfulness.
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-white/80">
              <CardContent className="p-8 text-center">
                <Users className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-red-800 mb-3">Expert Instructors</h3>
                <p className="text-orange-600">
                  Learn from certified yoga teachers with years of experience and passion for wellness.
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-white/80">
              <CardContent className="p-8 text-center">
                <Calendar className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-red-800 mb-3">Personal Guidance</h3>
                <p className="text-orange-600">
                  Come as you are, grow at your pace. Join as per your suitable time in flexible batches.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="font-spartan text-3xl font-light text-red-800 mb-6">Ready to Begin Your Journey?</h2>
          <p className="text-lg text-orange-600 mb-8 max-w-xl mx-auto">
            Join our welcoming community and discover the peace and strength that yoga brings to your life.
          </p>
          <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white">
            <Link href="/schedule">Get Started Today</Link>
          </Button>
        </div>
      </section>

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
