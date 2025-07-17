import { MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export function LeaveReview() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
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
                      <Label
                        htmlFor="firstName"
                        className="font-spartan text-gray-700"
                      >
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                        placeholder="Your first name"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="lastName"
                        className="font-spartan text-gray-700"
                      >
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
                    <Label
                      htmlFor="email"
                      className="font-spartan text-gray-700"
                    >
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
                    <Label
                      htmlFor="phone"
                      className="font-spartan text-gray-700"
                    >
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
                    <Label
                      htmlFor="subject"
                      className="font-spartan text-gray-700"
                    >
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                      placeholder="What can we help you with?"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="message"
                      className="font-spartan text-gray-700"
                    >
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

            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="border-orange-200">
                <CardContent className="p-8">
                  <h3 className="font-spartan text-2xl font-semibold text-[#D5451B] mb-6">
                    Get in Touch
                  </h3>

                  <div className="space-y-6">
                    <div className="flex items-start">
                      <MapPin className="h-6 w-6 text-[#FF9B45] mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-spartan font-semibold text-gray-800 mb-1">
                          Studio Location
                        </h4>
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
                        <h4 className="font-spartan font-semibold text-gray-800 mb-1">
                          Phone
                        </h4>
                        <p className="font-spartan text-gray-600">
                          (555) 123-YOGA
                        </p>
                        <p className="font-spartan text-sm text-gray-500">
                          Call or text us anytime
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Mail className="h-6 w-6 text-[#FF9B45] mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-spartan font-semibold text-gray-800 mb-1">
                          Email
                        </h4>
                        <p className="font-spartan text-gray-600">
                          hello@serenityyoga.com
                        </p>
                        <p className="font-spartan text-sm text-gray-500">
                          We'll respond within 24 hours
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Clock className="h-6 w-6 text-[#FF9B45] mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-spartan font-semibold text-gray-800 mb-1">
                          Studio Hours
                        </h4>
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

              <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-red-50">
                <CardContent className="p-8">
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">
                    New Student Special
                  </h3>
                  <p className="font-spartan text-gray-700 mb-4">
                    First class is free for new students! Come experience our
                    welcoming community and find your perfect practice.
                  </p>
                  <Button className="bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan">
                    Claim Your Free Class
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
