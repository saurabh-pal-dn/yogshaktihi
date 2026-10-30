import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { SmoothReveal } from "@/components/smooth-reveal";
import { Footer } from "@/components/footer";
import { LeaveReview } from "@/components/leave-review";
import { InitialsAvatar } from "@/components/initials-avatar";
import { getRecentReviews } from "@/lib/db";

export const revalidate = 3600;

export default async function TestimonialsPage() {
  const reviews = await getRecentReviews(9);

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
            {reviews.map((review) => (
              <SmoothReveal key={review.id} delay={100}>
                <Card className="border-orange-100 bg-white/80 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <InitialsAvatar
                        name={review.name}
                        className="mr-2 h-12 w-12 text-sm"
                      />
                      <div>
                        <h3 className="font-medium text-lg text-red-800">
                          {review.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex mb-3">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>

                    <div className="relative mb-4">
                      <Quote className="h-6 w-6 text-orange-300 absolute -top-2 -left-1" />
                      <p className="text-orange-600 pl-6 italic">
                        "{review.text}"
                      </p>
                    </div>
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
