import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Users, Calendar } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { SmoothReveal } from "@/components/smooth-reveal";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SchedulePage() {
  const workshops = [
    // {
    //   date: "August 9, 2025",
    //   title: "Fullmoon - Asana, Pranayama & Meditation",
    //   time: "08:30 PM - 10:00 PM",
    //   instructor: "Sarah Chen",
    //   level: "All Levels",
    //   price: "₹ 2200",
    //   venue: "The Immersion Room, Gurgaon",
    // },
    // {
    //   date: "August 16, 2025",
    //   title: "Dance meditation ft. Hand Pan & Sound Healing",
    //   time: "08:30 AM - 10:00 AM",
    //   instructor: "Sarah Chen",
    //   level: "All Levels",
    //   price: "₹ 3000",
    //   venue: "The Immersion Room, Gurgaon",
    // },
    {
      date: "January 31 | SAT",
      title: "Asana-Pranayama-Meditation",
      time: "08:00 AM - 09:30 PM",
      instructor: "Sarah Chen",
      level: "All Levels",
      price: "₹ 349",
      venue: "Online",
      description:
        "Start the year with clarity and purpose. Learn to set meaningful intentions through yoga and meditation.",
    },
  ];

  const regularClasses = [
    {
      day: "Monday",
      classes: [
        {
          time: "6:30 AM - 7:30 AM",
          name: "Morning Flow",
          level: "All Levels",
        },
        {
          time: "10:00 AM - 11:00 AM",
          name: "Morning Flow",
          level: "All Levels",
        },
        {
          time: "6:00 PM - 7:00 PM",
          name: "Evening Rejuvenate",
          level: "All Levels",
        },
      ],
    },
    {
      day: "Tuesday",
      classes: [
        {
          time: "6:30 AM - 7:30 AM",
          name: "Morning Flow",
          level: "All Levels",
        },
        {
          time: "8:00 AM - 9:00 AM",
          name: "Morning Rejuvenate",
          level: "All Levels",
        },
        {
          time: "10:00 AM - 11:00 AM",
          name: "Morning Flow",
          level: "All Levels",
        },
        {
          time: "6:00 PM - 7:00 PM",
          name: "Evening Rejuvenate",
          level: "All Levels",
        },
      ],
    },
    {
      day: "Wednesday",
      classes: [
        {
          time: "6:30 AM - 7:30 AM",
          name: "Morning Flow",
          level: "All Levels",
        },
        {
          time: "10:00 AM - 11:00 AM",
          name: "Morning Flow",
          level: "All Levels",
        },
        {
          time: "6:00 PM - 7:00 PM",
          name: "Evening Rejuvenate",
          level: "All Levels",
        },
      ],
    },
    {
      day: "Thursday",
      classes: [
        {
          time: "6:30 AM - 7:30 AM",
          name: "Morning Flow",
          level: "All Levels",
        },
        {
          time: "8:00 AM - 9:00 AM",
          name: "Morning Rejuvenate",
          level: "All Levels",
        },
        {
          time: "10:00 AM - 11:00 AM",
          name: "Morning Flow",
          level: "All Levels",
        },
        {
          time: "6:00 PM - 7:00 PM",
          name: "Evening Rejuvenate",
          level: "All Levels",
        },
      ],
    },
    {
      day: "Friday",
      classes: [
        {
          time: "6:30 AM - 7:30 AM",
          name: "Morning Flow",
          level: "All Levels",
        },
        {
          time: "10:00 AM - 11:00 AM",
          name: "Morning Flow",
          level: "All Levels",
        },
        {
          time: "6:00 PM - 7:00 PM",
          name: "Evening Rejuvenate",
          level: "All Levels",
        },
      ],
    },
    {
      day: "Saturday",
      classes: [
        {
          time: "6:30 AM - 7:30 AM",
          name: "Morning Flow",
          level: "All Levels",
        },
        {
          time: "8:00 AM - 9:00 AM",
          name: "Morning Rejuvenate",
          level: "All Levels",
        },
        {
          time: "4:30 PM - 5:30 PM",
          name: "Evening Flow",
          level: "All Levels",
        },
        {
          time: "6:00 PM - 7:00 PM",
          name: "Evening Rejuvenate",
          level: "All Levels",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-red-50">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center">
            <h1 className="font-spartan text-4xl md:text-5xl font-light text-red-800 mb-6">
              Class Schedule
            </h1>
            <p className="text-xl text-orange-600 max-w-2xl mx-auto">
              Find the perfect class for your schedule and practice level. All
              classes are designed to nurture your mind, body, and spirit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="https://wa.me/917039309379">
                <Button
                  size="lg"
                  className="bg-[#D5451B] hover:bg-[#B8391A] text-white text-lg font-spartan px-8 py-3 mt-4"
                >
                  Book Now
                </Button>
              </Link>
            </div>
          </SmoothReveal>
        </div>
      </section>

      {/* Regular Classes */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-3xl font-light text-red-800 flex items-center">
              <Users className="h-8 w-8 mr-3" />
              Weekly Class Schedule
            </h2>
          </SmoothReveal>
          <div className="grid gap-6">
            {regularClasses.map((day, index) => (
              <SmoothReveal delay={100}>
                <Card key={index} className="border-orange-100 bg-white/80">
                  <CardHeader>
                    <CardTitle className="text-2xl text-red-800">
                      {day.day}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-4 gap-4">
                      {day.classes.map((classItem, classIndex) => (
                        <div
                          key={classIndex}
                          className="p-4 bg-orange-50 rounded-lg"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium text-red-800">
                              {classItem.name}
                            </h4>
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
              </SmoothReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Special Workshops This Month */}
      <section>
        <div className="max-w-7xl mx-auto px-4 mt-16 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-3xl font-light text-red-800 mb-8 flex items-center">
              <Calendar className="h-8 w-8 mr-3" />
              Upcoming Workshops and Retreats
            </h2>
          </SmoothReveal>
          <div className="grid md:grid-cols-2 gap-6">
            {workshops.map((workshop, index) => (
              <SmoothReveal delay={200}>
                <Card
                  key={index}
                  className="border-orange-100 bg-white/80 hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="text-xl text-red-800">
                      {workshop.title}
                    </CardTitle>
                    {
                      <div className="flex flex-wrap gap-2 text-sm text-orange-600">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {workshop.date}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {workshop.time}
                        </span>
                      </div>
                    }
                  </CardHeader>
                  {
                    <CardContent>
                      <div className="flex justify-between">
                        <p className="text-orange-600 mb-4">{workshop.venue}</p>
                        <Badge
                          variant="outline"
                          className="bg-red-600 text-xs text-white hover:bg-red-700"
                        >
                          {workshop.price}
                        </Badge>
                      </div>
                    </CardContent>
                  }
                </Card>
              </SmoothReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mt-16 bg-white/50 rounded-lg p-8">
        <h3 className="text-2xl font-light text-red-800 mb-6 text-center">
          Class Pricing
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-orange-100 bg-white/80 text-center">
            <CardContent className="p-6">
              <h4 className="text-xl font-medium text-red-800 mb-2">
                🧘‍♀️ Group Classes (Online)
              </h4>
              <p className="text-lg font-light text-orange-600 mb-2">
                Per Session - ₹299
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
              <h4 className="text-xl font-medium text-red-800 mb-2">
                🧘‍♂️ Private Classes (Online)
              </h4>
              <p className="text-lg font-light text-orange-600 mb-2">
                Per Session - ₹999
                <br />
                8 Sessions - ₹7,499
                <br />
                12 Sessions - ₹10,999
                <br />
                16 Sessions - ₹14,499
              </p>
              <p className="text-sm text-orange-600"></p>
            </CardContent>
          </Card>
          <Card className="border-orange-100 bg-white/80 text-center">
            <CardContent className="p-6">
              <h4 className="text-xl font-medium text-red-800 mb-2">
                🏡 Private Classes (Offline)
              </h4>
              <p className="text-lg font-light text-orange-600 mb-2">
                Per Session - ₹1,499
                <br />
                16 Sessions (Monthly) - ₹19,999
              </p>
              <p className="text-sm text-orange-600"></p>
            </CardContent>
          </Card>
          <Card className="border-orange-100 bg-white/80 text-center">
            <CardContent className="p-6">
              <h4 className="text-xl font-medium text-red-800 mb-2">
                🌟 Special Sessions
              </h4>
              <p className="text-lg font-light text-orange-600 mb-2">
                Per Session - ₹999
              </p>
              <p className="text-sm text-orange-600">
                For (Flexibility / Therapeutic / Strength / Free Body
                Expression)
              </p>
            </CardContent>
          </Card>
          <Card className="border-orange-100 bg-white/80 text-center">
            <CardContent className="p-6">
              <h4 className="text-xl font-medium text-red-800 mb-2">
                🥗 Nutrition Counselling (Online)
              </h4>
              <p className="text-lg font-light text-orange-600 mb-2">
                Per Month - ₹2,499
              </p>
              <p className="text-sm text-orange-600">
                Personalised diet curated for your body and goals
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
