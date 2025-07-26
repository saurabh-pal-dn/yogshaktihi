"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { SmoothReveal } from "@/components/smooth-reveal";
import { Footer } from "@/components/footer";
import { LeaveReview } from "@/components/leave-review";

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: "Shristi Anand",
      role: "Marketing Manager",
      image: "/testimonials/profile-pictures/sa.png?height=100&width=100",
      rating: 5,
      text: "Priya has made me a Yoga girly now. What a serene experience!\nYoga se hi hoga. ☺️",
      class: "Vinyasa Flow",
    },
    {
      name: "Aaditya Bhawsar",
      role: "Marketing Manager",
      image: "/testimonials/profile-pictures/ab.png?height=100&width=100",
      rating: 5,
      text: "An amazing energy! Thank you for your guidance & motivation!♥️",
      class: "Vinyasa Flow",
    },
    {
      name: "Sashi Kalan",
      role: "Software Engineer",
      image: "/testimonials/profile-pictures/sk.png?height=100&width=100",
      rating: 5,
      text: "Thank you for the lovely, lively & mindful session. More love to you♥️♥️",
      class: "Restorative Yoga",
    },
    {
      name: "Utkarsh Sahu",
      role: "IT Manager",
      image: "/testimonials/profile-pictures/us.png?height=100&width=100",
      rating: 5,
      text: "It's my first time & I so relaxed now.\nGreat work team!",
      class: "Prenatal & Family Yoga",
    },
    {
      name: "Divya Singh",
      role: "Retired Teacher",
      image: "/testimonials/profile-pictures/ds.png?height=100&width=100",
      rating: 5,
      text: "Mind if full of positive energy!\nYogShaktihi has my heart!♥️♥️",
      class: "Gentle Hatha",
    },
    {
      name: "Kishika Mittal",
      role: "College Student",
      image: "/testimonials/profile-pictures/km.png?height=100&width=100",
      rating: 5,
      text: "Amazing vibes, loved the energy.\nHappy Yoga Day!",
      class: "Meditation Circle",
    },
    {
      name: "Fuzail Azaad",
      role: "Business Owner",
      image: "/testimonials/profile-pictures/fa.png?height=100&width=100",
      rating: 5,
      text: "Such a beautiful experience!\nPretty morning,\nBeautiful experience!\nCouldn't have asked for more.♥️",
      class: "Power Yoga",
    },
    {
      name: "Beatriz Freitas",
      role: "Nurse",
      image: "/testimonials/profile-pictures/bf.png?height=100&width=100",
      rating: 5,
      text: "Such a wholesome experience ♥️\nLOVED IT!\nWill be practicing Yoga everyday Now! ♥️",
      class: "Yin Yoga",
    },
    {
      name: "Mehak Singh",
      role: "Artist",
      image: "/testimonials/profile-pictures/ms.png?height=100&width=100",
      rating: 5,
      text: "Hi, it was so amazing & relaxing at the same time. Thank you so much! 😊",
      class: "Morning Flow",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-red-50">
      <Navigation />

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-spartan text-4xl md:text-5xl font-light text-red-800 mb-6">
            What Our Students Say
          </h1>
          <p className="text-xl text-orange-600 max-w-3xl mx-auto leading-relaxed">
            Hear from our amazing community of practitioners who have found
            peace, strength, and transformation through Yoga at YogShaktihi.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 justify-center items-center mb-8 mt-8">
            {["1.jpg", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp"].map(
              (img, i) => (
                <img
                  key={img}
                  src={`testimonials/page/${img}`}
                  className={
                    `mx-auto w-24 h-24 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-xl object-cover shadow-lg transition-transform duration-500 ease-in-out ` +
                    `hover:scale-110 hover:rotate-2 hover:shadow-2xl ` +
                    `animate-fade-in animate-delay-${i * 100}`
                  }
                  style={{ animation: `fadeIn 0.8s ease ${i * 0.1}s both` }}
                  alt={img.split(".")[0]}
                />
              )
            )}
          </div>
          <style jsx>{`
            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: scale(0.95) translateY(20px);
              }
              to {
                opacity: 1;
                transform: scale(1) translateY(0);
              }
            }
          `}</style>
        </div>

        {/* Stats Section */}
        <section className="mb-16 bg-white/50 rounded-lg p-8">
          <SmoothReveal delay={100}>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-light text-red-800 mb-2">
                  100% assured
                </div>
                <div className="text-orange-600">Serving Community</div>
              </div>
              <div>
                <div className="text-3xl font-light text-red-800 mb-2">
                  4.9/5
                </div>
                <div className="text-orange-600">Average Rating</div>
              </div>
              <div>
                <div className="text-3xl font-light text-red-800 mb-2">95%</div>
                <div className="text-orange-600">Would Recommend</div>
              </div>
            </div>
          </SmoothReveal>
        </section>

        {/* Testimonials Grid */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <SmoothReveal delay={100}>
                <Card
                  key={index}
                  className="border-orange-100 bg-white/80 hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-2 object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-lg text-red-800">
                          {testimonial.name}
                        </h3>
                        {/* <p className="text-sm text-orange-600">
                          {testimonial.role}
                        </p> */}
                      </div>
                    </div>

                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>

                    <div className="relative mb-4">
                      <Quote className="h-6 w-6 text-orange-300 absolute -top-2 -left-1" />
                      <p className="text-orange-600 pl-6 italic">
                        "{testimonial.text}"
                      </p>
                    </div>
                    {/* UNUSED: Favourite class info */}
                    {/* <div className="text-xs text-orange-500 font-medium">
                      Favorite Class: {testimonial.class}
                    </div> */}
                  </CardContent>
                </Card>
              </SmoothReveal>
            ))}
          </div>
        </section>

        {/* Review Form CTA */}
        <section className="mt-16 text-center">
          <SmoothReveal delay={300}>
            <Card className="border-orange-100 bg-white/80 max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="font-spartan text-2xl font-light text-red-800 mb-4">
                  Share Your Experience
                </h3>
                <p className="text-orange-600 mb-6">
                  Have you practiced with us? We'd love to hear about your
                  journey and how yoga has impacted your life.
                </p>
                <LeaveReview />
              </CardContent>
            </Card>
          </SmoothReveal>
        </section>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
