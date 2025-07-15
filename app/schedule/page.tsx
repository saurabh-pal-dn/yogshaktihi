import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, ArrowLeft, Clock, Users, Calendar } from "lucide-react"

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
    <div className="bg-gradient-to-b from-orange-50 to-red-50 min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-orange-100 sticky top-0 z-50">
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
              <Link href="/about" className="text-red-700 hover:text-orange-600 transition-colors">
                About
              </Link>
              <Link href="/schedule" className="text-red-700 hover:text-orange-600 transition-colors font-medium">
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

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-spartan text-4xl md:text-5xl font-light text-red-800 mb-6">Class Schedule</h1>
          <p className="text-xl text-orange-600 max-w-2xl mx-auto">
            Find the perfect class for your schedule and practice level. All classes are designed to nurture your mind,
            body, and spirit.
          </p>
        </div>

        {/* Regular Classes */}
        <section>
          <h2 className="font-spartan text-3xl font-light text-red-800 mb-8 flex items-center">
            <Users className="h-8 w-8 mr-3" />
            Weekly Class Schedule
          </h2>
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




        {/* Special Workshops */}
        <section className="mt-16">
          <h2 className="font-spartan text-3xl font-light text-red-800 mb-8 flex items-center">
            <Calendar className="h-8 w-8 mr-3" />
            Upcoming Workshops and Retreats
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {workshops.map((workshop, index) => (
              <Card key={index} className="border-orange-100 bg-white/80 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl text-red-800">{workshop.title}</CardTitle>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Pricing Info */}
        <section className="mt-16 bg-white/50 rounded-lg p-8">
          <h3 className="text-2xl font-light text-red-800 mb-6 text-center">Class Pricing</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-orange-100 bg-white/80 text-center">
              <CardContent className="p-6">
                <h4 className="text-xl font-medium text-red-800 mb-2">🧘‍♀️ Group Classes (Online)</h4>
                <p className="text-lg font-light text-orange-600 mb-2">Per Session - ₹299
                  <br />
                  Monthly (12 Sessions) - ₹2,999
                </p>
                <p className="text-sm text-orange-600">
                  👉 Valid for 1 month from the first class
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-white/80 text-center">
              <CardContent className="p-6">
                <h4 className="text-xl font-medium text-red-800 mb-2">🧘‍♂️ Private Classes (Online)</h4>
                <p className="text-lg font-light text-orange-600 mb-2">
                  Per Session - ₹999<br />
                  8 Sessions - ₹7,499<br />
                  12 Sessions - ₹10,999<br />
                  16 Sessions - ₹14,499
                </p>
                <p className="text-sm text-orange-600">
                  
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-white/80 text-center">
              <CardContent className="p-6">
                <h4 className="text-xl font-medium text-red-800 mb-2">🏡 Private Classes (Offline)</h4>
                <p className="text-lg font-light text-orange-600 mb-2">
                  Per Session - ₹1,499
                  <br />
                  16 Sessions (Monthly) - ₹19,999</p>
                <p className="text-sm text-orange-600">
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-white/80 text-center">
              <CardContent className="p-6">
                <h4 className="text-xl font-medium text-red-800 mb-2">🌟 Special Sessions</h4>
                <p className="text-lg font-light text-orange-600 mb-2">Per Session - ₹999
                </p>
                <p className="text-sm text-orange-600">
                  For (Flexibility / Therapeutic / Strength / Free Body Expression)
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
