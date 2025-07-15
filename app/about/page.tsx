import Link from "next/link";
import { Button } from "@/components/ui/button";
import React from "react";
import Slider from "react-slick";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, Heart, Users, Award, Phone, Mail, MapPin } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { SmoothReveal } from "@/components/smooth-reveal";

// function AutoPlay() {
//   const settings = {
//     dots: true,
//     infinite: true,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: true,
//     speed: 2000,
//     autoplaySpeed: 7000,
//     cssEase: "linear",
//   };
//   return (
//     <div className="slider-container">
//       <Slider {...settings}>
//         <div>
//           <img src="/about-us/1.JPEG" />
//         </div>
//         <div>
//           <img src="/about-us/2.JPEG" />
//         </div>
//         <div>
//           <img src="/about-us/3.JPEG" />
//         </div>
//         <div>
//           <img src="/about-us/4.JPEG" />
//         </div>
//         <div>
//           <img src="/about-us/5.JPEG" />
//         </div>
//         <div>
//           <img src="/about-us/6.JPEG" />
//         </div>
//         <div>
//           <img src="/about-us/7.JPEG" />
//         </div>
//         <div>
//           <img src="/about-us/8.JPEG" />
//         </div>
//       </Slider>
//     </div>
//   );
// }

export default function AboutPage() {
  // let images = AutoPlay();
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-red-50">
      <Navigation />

      {/* Hero Section */}

      <div className="text-center mb-16 mt-10">
        <SmoothReveal className="text-center">
          <h1 className="font-spartan text-4xl md:text-5xl font-light text-red-800 mb-6">
            About Yogshaktihi
          </h1>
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
              <h2 className="font-spartan text-3xl font-light text-red-800 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-orange-600">
                <p>
                  Yogshaktihi was born out of a deeply personal journey. As a
                  fashion model living in a fast-paced, demanding world, I often
                  found myself overwhelmed and disconnected. It was through the
                  practice of yoga that I discovered a sense of grounding -
                  physically, emotionally, and spiritually. Yoga gave me
                  strength, peace, and clarity. It helped me navigate the chaos,
                  stay centered, and live with more intention. I created
                  Yogshaktihi to share this transformative experience with
                  others to build a community where we move beyond appearances
                  and truly connect with ourselves.
                </p>
                <p>
                  Here at Yogshaktihi, we focus not just on flexibility or
                  fitness, but on mindful movement, breath, and inner awareness.
                  There's no pressure to perform - just space to be real,
                  present, and supported.
                </p>
                <p>
                  Whether you're brand new to yoga or deepening your practice,
                  you're welcome here. If you're seeking balance, calm, or a
                  deeper connection to yourself, this is your place.
                </p>
                <p>Let's journey inward together.</p>
                <p>Thank you for being here. Namaste. 🙏</p>
              </div>
            </div>
            <div className="bg-white/80 rounded-xs p-1">
              <img
                src="/about-us/about-us.gif?height=650&width=400"
                alt="Yoga studio interior"
                className="w-full h-64 object-cover rounded-xs"
              />
            </div>
          </div>
        </SmoothReveal>
      </section>

      {/* Our Philosophy */}
      <section className="mb-16 bg-white/50 rounded-lg p-8">
        <SmoothReveal className="text-center mb-16">
          <h2 className="font-spartan text-3xl font-light text-red-800 mb-6 text-center">
            Our Philosophy
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-orange-100 bg-white/80">
              <CardContent className="p-6">
                <h3 className="text-xl font-medium text-red-800 mb-3">
                  Mindful Movement
                </h3>
                <p className="text-orange-600">
                  Every pose is an opportunity to connect with your breath and
                  be present in the moment.
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-white/80">
              <CardContent className="p-6">
                <h3 className="text-xl font-medium text-red-800 mb-3">
                  Inclusive Community
                </h3>
                <p className="text-orange-600">
                  Yoga is for everyone, regardless of age, experience level, or
                  physical ability.
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-white/80">
              <CardContent className="p-6">
                <h3 className="text-xl font-medium text-red-800 mb-3">
                  Holistic Wellness
                </h3>
                <p className="text-orange-600">
                  We nurture the mind, body, and spirit through integrated
                  wellness practices.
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
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-6">
              Meet Our Instructors
            </h2>
          </SmoothReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SmoothReveal delay={100}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/instructors/priya.JPEG?height=200&width=200"
                    alt="Priya Singh"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">
                    Priya
                  </h3>
                  <p className="text-orange-600 mb-3">
                    Founder & Yoga Instructor
                  </p>
                  <p className="text-sm text-orange-600">
                    RYT-500, Specializes in Ashtanga, Vinyasa, Free Body
                    Movements, Pranayama & Meditation
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/instructors/gaurav.jpg?height=200&width=200"
                    alt="Gaurav"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">
                    Gaurav
                  </h3>
                  <p className="text-orange-600 mb-3">Yoga Instructor</p>
                  <p className="text-sm text-orange-600">
                    Specializes in Hatha Yoga, Handstand, Strength, Flexibility,
                    Balance & Sound Healing Sessions with 10+ years of
                    experience
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/instructors/harshita.jpg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">
                    Harshita
                  </h3>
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
                    src="/instructors/anamika.jpg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">
                    Anamika
                  </h3>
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
                    src="/instructors/manhasa.jpg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">
                    Manhasa
                  </h3>
                  <p className="text-orange-600 mb-3">Yoga Instructor</p>
                  <p className="text-sm text-orange-600">
                    RYT-500, Specializes in Ashtanga, Vinyasa & Sound Healing
                    Sessions
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6 text-center">
                  <img
                    src="/instructors/deep.jpeg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">
                    Deep
                  </h3>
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
                    src="/instructors/aanal.jpg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">
                    Aanal
                  </h3>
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
                    src="/instructors/virat.jpg?height=200&width=200"
                    alt="Emma Thompson"
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-medium text-red-800 mb-2">
                    Virat
                  </h3>
                  <p className="text-orange-600 mb-3">Yoga Instructor</p>
                  <p className="text-sm text-orange-600">
                    Masters in Yoga and RYT-200, Focuses on Ashtanga Vinyasa &
                    Therapeutic Sessions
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
            <h2 className="font-spartan text-4xl font-bold text-[#D5451B] mb-6">
              Ready to Begin Your Journey?
            </h2>
            <p className="font-spartan text-lg text-gray-600 mb-8">
              Join our welcoming community and discover the transformative power
              of yoga
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan px-8 py-3"
              >
                <Link href="/contact ">Contact Us</Link>
              </Button>
            </div>
          </SmoothReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#D5451B] text-white py-12 px-4">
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
                <p>＠yogshaktihi</p>
                <p>📞 +91 76685 10005</p>
                <p>✉️ info@yogshaktihi.in</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
