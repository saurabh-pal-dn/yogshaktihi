import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Leaf, Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { SmoothReveal } from "@/components/smooth-reveal"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-red-50">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center">
            <h1 className="font-spartan text-4xl md:text-5xl font-light text-red-800 mb-6">Get in Touch</h1>
            <p className="text-xl text-orange-600 max-w-2xl mx-auto leading-relaxed">
            </p>
          </SmoothReveal>
        </div>
      </section>
      <div className="text-center mb-16 mt-10">
          <SmoothReveal className="text-center">
          <h1 className="font-spartan text-4xl md:text-5xl font-light text-red-800 mb-6">Get in Touch</h1>
          <p className="text-xl text-orange-600 max-w-3xl mx-auto leading-relaxed">
              We'd love to hear from you. Whether you have questions about our classes, want to book a session, we're here for you.
          </p>
        </SmoothReveal>

      </div>

      {/* Contact Form and Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <SmoothReveal>
              {/* Contact Form */}
              <Card className="border-orange-200">
                <CardHeader>
                  <CardTitle className="font-spartan text-2xl text-[#D5451B] flex items-center">
                    <MessageCircle className="h-6 w-6 mr-2 text-[#FF9B45]" />
                    Send us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName" className="font-spartan text-gray-700">
                          First Name
                        </Label>
                        <Input
                          id="firstName"
                          className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                          placeholder="Your first name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="font-spartan text-gray-700">
                          Last Name
                        </Label>
                        <Input
                          id="lastName"
                          className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                          placeholder="Your last name"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className="font-spartan text-gray-700">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="font-spartan text-gray-700">
                        Phone (Optional)
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <Label htmlFor="subject" className="font-spartan text-gray-700">
                        Subject
                      </Label>
                      <Input
                        id="subject"
                        className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                        placeholder="What can we help you with?"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="font-spartan text-gray-700">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        rows={5}
                        className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                        placeholder="Tell us more about your inquiry..."
                      />
                    </div>

                    <Button className="w-full bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan py-3">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </SmoothReveal>

            {/* Contact Information */}
            <div className="space-y-8">
              <SmoothReveal delay={200}>
                <Card className="border-orange-200">
                  <CardContent className="p-8">
                    <h3 className="font-spartan text-2xl font-semibold text-[#D5451B] mb-6">Get in Touch</h3>

                    <div className="space-y-6">
                      <div className="flex items-start">
                        <MapPin className="h-6 w-6 text-[#FF9B45] mr-4 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-spartan font-semibold text-gray-800 mb-1">Studio Location</h4>
                          <p className="font-spartan text-gray-600">
                            123 Wellness Street
                            <br />
                            Peaceful City, PC 12345
                            <br />
                            United States
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <Phone className="h-6 w-6 text-[#FF9B45] mr-4 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-spartan font-semibold text-gray-800 mb-1">Phone</h4>
                          <p className="font-spartan text-gray-600">(555) 123-YOGA</p>
                          <p className="font-spartan text-sm text-gray-500">Call or text us anytime</p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <Mail className="h-6 w-6 text-[#FF9B45] mr-4 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-spartan font-semibold text-gray-800 mb-1">Email</h4>
                          <p className="font-spartan text-gray-600">hello@serenityyoga.com</p>
                          <p className="font-spartan text-sm text-gray-500">We'll respond within 24 hours</p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <Clock className="h-6 w-6 text-[#FF9B45] mr-4 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-spartan font-semibold text-gray-800 mb-1">Studio Hours</h4>
                          <div className="font-spartan text-gray-600 space-y-1">
                            <p>Monday - Friday: 6:00 AM - 9:00 PM</p>
                            <p>Saturday: 7:00 AM - 7:00 PM</p>
                            <p>Sunday: 8:00 AM - 6:00 PM</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SmoothReveal>

              <SmoothReveal delay={400}>
                <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-red-50">
                  <CardContent className="p-8">
                    <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">New Student Special</h3>
                    <p className="font-spartan text-gray-700 mb-4">
                      First class is free for new students! Come experience our welcoming community and find your
                      perfect practice.
                    </p>
                    <Button className="bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan">
                      Claim Your Free Class
                    </Button>
                  </CardContent>
                </Card>
              </SmoothReveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-6">Frequently Asked Questions</h2>
            <p className="font-spartan text-lg text-gray-600">Quick answers to common questions</p>
          </SmoothReveal>

          <div className="grid md:grid-cols-2 gap-8">
            <SmoothReveal delay={100}>
              <Card className="bg-white border-orange-200">
                <CardContent className="p-6">
                  <h3 className="font-spartan font-semibold text-[#D5451B] mb-3">Do I need to bring my own mat?</h3>
                  <p className="font-spartan text-gray-600">
                    We provide all necessary equipment including mats, blocks, and straps. You're welcome to bring your
                    own mat if you prefer.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="bg-white border-orange-200">
                <CardContent className="p-6">
                  <h3 className="font-spartan font-semibold text-[#D5451B] mb-3">What should I wear to class?</h3>
                  <p className="font-spartan text-gray-600">
                    Comfortable, stretchy clothing that allows for movement. Avoid loose clothing that might get in the
                    way during poses.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="bg-white border-orange-200">
                <CardContent className="p-6">
                  <h3 className="font-spartan font-semibold text-[#D5451B] mb-3">
                    I'm a complete beginner. Which class should I start with?
                  </h3>
                  <p className="font-spartan text-gray-600">
                    Our Hatha Yoga and Gentle Yoga classes are perfect for beginners. We also offer beginner workshops
                    monthly.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={400}>
              <Card className="bg-white border-orange-200">
                <CardContent className="p-6">
                  <h3 className="font-spartan font-semibold text-[#D5451B] mb-3">
                    How early should I arrive for class?
                  </h3>
                  <p className="font-spartan text-gray-600">
                    Please arrive 10-15 minutes early to check in, set up your space, and settle in before class begins.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={500}>
              <Card className="bg-white border-orange-200">
                <CardContent className="p-6">
                  <h3 className="font-spartan font-semibold text-[#D5451B] mb-3">
                    Can I cancel or reschedule my class?
                  </h3>
                  <p className="font-spartan text-gray-600">
                    Yes, you can cancel or reschedule up to 2 hours before class time through our online booking system
                    or by calling us.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={600}>
              <Card className="bg-white border-orange-200">
                <CardContent className="p-6">
                  <h3 className="font-spartan font-semibold text-[#D5451B] mb-3">Do you offer private sessions?</h3>
                  <p className="font-spartan text-gray-600">
                    Yes, we offer private and semi-private sessions. Contact us to schedule a personalized session with
                    one of our instructors.
                  </p>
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
