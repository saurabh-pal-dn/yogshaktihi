import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Clock, Users, Calendar, Phone, Mail, MapPin } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { SmoothReveal } from "@/components/smooth-reveal"

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center">
            <h1 className="font-spartan text-5xl md:text-6xl font-bold text-[#D5451B] mb-6">Class Schedule</h1>
            <p className="font-spartan text-xl text-gray-700 max-w-3xl mx-auto">
              Find the perfect class for your schedule and practice level
            </p>
          </SmoothReveal>
        </div>
      </section>

      {/* Special Workshops This Month */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-4">Special Workshops This Month</h2>
            <p className="font-spartan text-lg text-gray-600">Join us for these unique learning experiences</p>
          </SmoothReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SmoothReveal delay={100}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-red-100 text-[#D5451B] hover:bg-red-200">Workshop</Badge>
                    <Calendar className="h-5 w-5 text-[#FF9B45]" />
                  </div>
                  <CardTitle className="font-spartan text-xl text-[#D5451B]">Meditation Intensive</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-spartan text-gray-600 mb-4">
                    Deep dive into mindfulness and meditation techniques for inner peace
                  </p>
                  <div className="space-y-2 font-spartan text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      January 15, 2024
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      2:00 PM - 5:00 PM
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      Max 15 participants
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-orange-100">
                    <div className="flex items-center justify-between">
                      <span className="font-spartan font-semibold text-[#D5451B]">$75</span>
                      <Button size="sm" className="bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan">
                        Book Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-red-100 text-[#D5451B] hover:bg-red-200">Workshop</Badge>
                    <Calendar className="h-5 w-5 text-[#FF9B45]" />
                  </div>
                  <CardTitle className="font-spartan text-xl text-[#D5451B]">Arm Balance Mastery</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-spartan text-gray-600 mb-4">
                    Build strength and confidence in challenging arm balance poses
                  </p>
                  <div className="space-y-2 font-spartan text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      January 22, 2024
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      1:00 PM - 4:00 PM
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      Max 12 participants
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-orange-100">
                    <div className="flex items-center justify-between">
                      <span className="font-spartan font-semibold text-[#D5451B]">$85</span>
                      <Button size="sm" className="bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan">
                        Book Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-red-100 text-[#D5451B] hover:bg-red-200">Workshop</Badge>
                    <Calendar className="h-5 w-5 text-[#FF9B45]" />
                  </div>
                  <CardTitle className="font-spartan text-xl text-[#D5451B]">Yoga Philosophy</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-spartan text-gray-600 mb-4">
                    Explore the ancient wisdom and philosophical foundations of yoga
                  </p>
                  <div className="space-y-2 font-spartan text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      January 29, 2024
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      10:00 AM - 1:00 PM
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      Max 20 participants
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-orange-100">
                    <div className="flex items-center justify-between">
                      <span className="font-spartan font-semibold text-[#D5451B]">$65</span>
                      <Button size="sm" className="bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan">
                        Book Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-4">Weekly Class Schedule</h2>
            <p className="font-spartan text-lg text-gray-600">Regular classes throughout the week</p>
          </SmoothReveal>

          <div className="grid gap-6">
            <SmoothReveal delay={100}>
              <Card className="bg-white border-orange-200">
                <CardHeader>
                  <CardTitle className="font-spartan text-2xl text-[#D5451B]">Monday</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-spartan font-semibold text-[#D5451B]">7:00 AM</span>
                        <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200">Beginner</Badge>
                      </div>
                      <h4 className="font-spartan font-medium text-gray-800">Morning Hatha</h4>
                      <p className="font-spartan text-sm text-gray-600">with Maya • 60 min</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-spartan font-semibold text-[#D5451B]">12:00 PM</span>
                        <Badge className="bg-red-100 text-[#D5451B] hover:bg-red-200">Intermediate</Badge>
                      </div>
                      <h4 className="font-spartan font-medium text-gray-800">Vinyasa Flow</h4>
                      <p className="font-spartan text-sm text-gray-600">with James • 75 min</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-spartan font-semibold text-[#D5451B]">7:00 PM</span>
                        <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200">All Levels</Badge>
                      </div>
                      <h4 className="font-spartan font-medium text-gray-800">Restorative Yoga</h4>
                      <p className="font-spartan text-sm text-gray-600">with Sarah • 90 min</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="bg-white border-orange-200">
                <CardHeader>
                  <CardTitle className="font-spartan text-2xl text-[#D5451B]">Tuesday</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-spartan font-semibold text-[#D5451B]">6:30 AM</span>
                        <Badge className="bg-red-100 text-[#D5451B] hover:bg-red-200">Intermediate</Badge>
                      </div>
                      <h4 className="font-spartan font-medium text-gray-800">Power Yoga</h4>
                      <p className="font-spartan text-sm text-gray-600">with James • 60 min</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-spartan font-semibold text-[#D5451B]">10:00 AM</span>
                        <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200">Beginner</Badge>
                      </div>
                      <h4 className="font-spartan font-medium text-gray-800">Gentle Yoga</h4>
                      <p className="font-spartan text-sm text-gray-600">with Sarah • 75 min</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-spartan font-semibold text-[#D5451B]">6:00 PM</span>
                        <Badge className="bg-red-100 text-[#D5451B] hover:bg-red-200">Advanced</Badge>
                      </div>
                      <h4 className="font-spartan font-medium text-gray-800">Ashtanga Primary</h4>
                      <p className="font-spartan text-sm text-gray-600">with Maya • 90 min</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="bg-white border-orange-200">
                <CardHeader>
                  <CardTitle className="font-spartan text-2xl text-[#D5451B]">Wednesday</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-spartan font-semibold text-[#D5451B]">7:00 AM</span>
                        <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200">All Levels</Badge>
                      </div>
                      <h4 className="font-spartan font-medium text-gray-800">Meditation & Flow</h4>
                      <p className="font-spartan text-sm text-gray-600">with Maya • 75 min</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-spartan font-semibold text-[#D5451B]">12:30 PM</span>
                        <Badge className="bg-orange-100 text-[#D5451B] hover:bg-orange-200">Beginner</Badge>
                      </div>
                      <h4 className="font-spartan font-medium text-gray-800">Lunch Break Yoga</h4>
                      <p className="font-spartan text-sm text-gray-600">with Sarah • 45 min</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-spartan font-semibold text-[#D5451B]">7:30 PM</span>
                        <Badge className="bg-red-100 text-[#D5451B] hover:bg-red-200">Intermediate</Badge>
                      </div>
                      <h4 className="font-spartan font-medium text-gray-800">Hot Vinyasa</h4>
                      <p className="font-spartan text-sm text-gray-600">with James • 75 min</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-4">Class Packages</h2>
            <p className="font-spartan text-lg text-gray-600">Choose the package that fits your practice</p>
          </SmoothReveal>

          <div className="grid md:grid-cols-3 gap-8">
            <SmoothReveal delay={100}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <CardTitle className="font-spartan text-xl text-[#D5451B]">Drop-In</CardTitle>
                  <div className="font-spartan text-3xl font-bold text-gray-800">$25</div>
                  <p className="font-spartan text-gray-600">per class</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 font-spartan text-gray-600">
                    <li>• Single class access</li>
                    <li>• All equipment provided</li>
                    <li>• Perfect for trying us out</li>
                  </ul>
                  <Button className="w-full mt-6 bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan">
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow bg-gradient-to-br from-orange-50 to-red-50">
                <CardHeader className="text-center">
                  <Badge className="bg-[#FF9B45] text-white mb-2">Most Popular</Badge>
                  <CardTitle className="font-spartan text-xl text-[#D5451B]">Monthly Unlimited</CardTitle>
                  <div className="font-spartan text-3xl font-bold text-gray-800">$120</div>
                  <p className="font-spartan text-gray-600">per month</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 font-spartan text-gray-600">
                    <li>• Unlimited classes</li>
                    <li>• Priority booking</li>
                    <li>• 10% off workshops</li>
                    <li>• Guest pass included</li>
                  </ul>
                  <Button className="w-full mt-6 bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan">
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <CardTitle className="font-spartan text-xl text-[#D5451B]">Class Pack</CardTitle>
                  <div className="font-spartan text-3xl font-bold text-gray-800">$200</div>
                  <p className="font-spartan text-gray-600">10 classes</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 font-spartan text-gray-600">
                    <li>• 10 class credits</li>
                    <li>• 3-month expiration</li>
                    <li>• Shareable with family</li>
                    <li>• Save $50</li>
                  </ul>
                  <Button className="w-full mt-6 bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan">
                    Purchase
                  </Button>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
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
