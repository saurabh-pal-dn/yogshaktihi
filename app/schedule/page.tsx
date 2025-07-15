import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Clock, Users, Calendar, Phone, Mail, MapPin } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { SmoothReveal } from "@/components/smooth-reveal"

export default function SchedulePage() {

  const workshops = [
    /*
    {
      date: "January 5, 2024",
      title: "New Year, New You: Intention Setting Workshop",
      time: "10:00 AM - 12:00 PM",
      instructor: "Sarah Chen",
      level: "All Levels",
      price: "$45",
      description:
        "Start the year with clarity and purpose. Learn to set meaningful intentions through yoga and meditation.",
    },
    {
      date: "January 12, 2024",
      title: "Restorative Yoga & Sound Bath",
      time: "7:00 PM - 8:30 PM",
      instructor: "Michael Rodriguez",
      level: "Beginner",
      price: "$35",
      description: "Deeply relaxing session combining gentle poses with healing sound vibrations.",
    },
    */
    {
      date: "January 5, 2024",
      title: "New Workshop coming soon 😊",
      time: "10:00 AM - 12:00 PM",
      instructor: "Sarah Chen",
      level: "All Levels",
      price: "$45",
      description:
        "Start the year with clarity and purpose. Learn to set meaningful intentions through yoga and meditation.",
    }
    
  ]
  

  const regularClasses = [
    {
      day: "Monday",
      classes: [
        { time: "6:30 AM - 7:30 AM", name: "Morning Flow", level: "All Levels" },
        { time: "10:00 AM - 11:00 AM", name: "Morning Flow", level: "All Levels" },
        { time: "6:00 PM - 7:00 PM", name: "Evening Rejuvenate", level: "All Levels" },
      ],
    },
    {
      day: "Tuesday",
      classes: [
        { time: "6:30 AM - 7:30 AM", name: "Morning Flow", level: "All Levels" },
        { time: "8:00 AM - 9:00 AM", name: "Morning Rejuvenate", level: "All Levels" },
        { time: "10:00 AM - 11:00 AM", name: "Morning Flow", level: "All Levels" },
        { time: "6:00 PM - 7:00 PM", name: "Evening Rejuvenate", level: "All Levels" },
      ],
    },
    {
      day: "Wednesday",
      classes: [
        { time: "6:30 AM - 7:30 AM", name: "Morning Flow", level: "All Levels" },
        { time: "10:00 AM - 11:00 AM", name: "Morning Flow", level: "All Levels" },
        { time: "6:00 PM - 7:00 PM", name: "Evening Rejuvenate", level: "All Levels" },
      ],
    },
    {
      day: "Thursday",
      classes: [
        { time: "6:30 AM - 7:30 AM", name: "Morning Flow", level: "All Levels" },
        { time: "8:00 AM - 9:00 AM", name: "Morning Rejuvenate", level: "All Levels" },
        { time: "10:00 AM - 11:00 AM", name: "Morning Flow", level: "All Levels" },
        { time: "6:00 PM - 7:00 PM", name: "Evening Rejuvenate", level: "All Levels" },
      ],
    },
    {
      day: "Friday",
      classes: [
        { time: "6:30 AM - 7:30 AM", name: "Morning Flow", level: "All Levels" },
        { time: "10:00 AM - 11:00 AM", name: "Morning Flow", level: "All Levels" },
        { time: "6:00 PM - 7:00 PM", name: "Evening Rejuvenate", level: "All Levels" },
      ],
    },
    {
      day: "Saturday",
      classes: [
        { time: "6:30 AM - 7:30 AM", name: "Morning Flow", level: "All Levels" },
        { time: "8:00 AM - 9:00 AM", name: "Morning Rejuvenate", level: "All Levels" },
        { time: "4:30 PM - 5:30 PM", name: "Evening Flow", level: "All Levels" },
        { time: "6:00 PM - 7:00 PM", name: "Evening Rejuvenate", level: "All Levels" },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center">
            <h1 className="font-spartan text-4xl md:text-5xl font-light text-red-800 mb-6">Class Schedule</h1>
            <p className="text-xl text-orange-600 max-w-2xl mx-auto">
              Find the perfect class for your schedule and practice level. All classes are designed to nurture your mind,
              body, and spirit.
            </p>
          </SmoothReveal>
        </div>
      </section>

      {/* Regular Classes */}
      <section>
        <SmoothReveal className="text-center mb-16">
        <h2 className="font-spartan text-3xl font-light text-red-800 mb-8 flex items-center">
          <Users className="h-8 w-8 mr-3" />
          Weekly Class Schedule
        </h2>
        </SmoothReveal>
        <div className="grid gap-6">
          {regularClasses.map((day, index) => (
            <Card key={index} className="border-orange-100 bg-white/80">
              <CardHeader>
                <CardTitle className="text-2xl text-red-800">{day.day}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {day.classes.map((classItem, classIndex) => (
                    <div key={classIndex} className="p-4 bg-orange-50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-red-800">{classItem.name}</h4>
                      </div>
                      <p className="text-sm text-orange-600 mb-1">
                        <Clock className="h-3 w-3 inline mr-1" />
                        {classItem.time}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Special Workshops This Month */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-3xl font-light text-red-800 mb-8 flex items-center">
              <Calendar className="h-8 w-8 mr-3" />
              Upcoming Workshops and Retreats
            </h2>
          </SmoothReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {workshops.map((workshop, index) => (
              <SmoothReveal delay={200}>
                <Card key={index} className="border-orange-100 bg-white/80 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-xl text-red-800">{workshop.title}</CardTitle>
                    </div>
                  </CardHeader>
                </Card>
              </SmoothReveal>
            ))}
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
