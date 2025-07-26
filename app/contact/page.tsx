import { Card, CardContent } from "@/components/ui/card";
import { Navigation } from "@/components/navigation";
import { SmoothReveal } from "@/components/smooth-reveal";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-red-50">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <SmoothReveal delay={100}>
            <h1 className="font-spartan text-4xl md:text-5xl font-light text-red-800 mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-orange-600 max-w-2xl mx-auto leading-relaxed">
              We're here for you. Whether you have any queries related to our
              classes or want to book a session, feel free to get in touch.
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

        <div className="grid lg:grid-cols-1 gap-6">
          <div className="space-y-8">
            <SmoothReveal delay={300}>
              {/* FAQ */}
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6">
                  <h3 className="font-spartan text-xl font-medium text-red-800 mb-4">
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="font-medium text-red-800 mb-1">
                        What styles of yoga do you offer?
                      </p>
                      <p className="text-sm text-orange-600">
                        We offer a variety of styles including Ashtanga,
                        Vinyasa, Hatha & Yin. Each class is guided by certified
                        instructors to suit different experience levels and
                        goals.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-red-800 mb-1">
                        I'm a beginner. Which class is right for me?
                      </p>
                      <p className="text-sm text-orange-600">
                        Welcome! We recommend starting with our Beginner Yoga or
                        Gentle Hatha classes. These focus on foundational poses,
                        breathing techniques, and alignment.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-red-800 mb-1">
                        What equipment do I need for online yoga classes?
                      </p>
                      <p className="text-sm text-orange-600">
                        You'll need a yoga mat, a stable internet connection,
                        and comfortable clothes. Optional but helpful props
                        include yoga blocks, a strap (or belt), a cushion or
                        bolster, and a blanket for support and relaxation. Many
                        household items can be used as substitutes!
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-red-800 mb-1">
                        Can I do yoga if I'm not flexible?
                      </p>
                      <p className="text-sm text-orange-600">
                        Absolutely! Yoga is not about being flexible, it's about
                        becoming more mindful, strong, and mobile over time.
                        Flexibility improves with consistent practice.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-red-800 mb-1">
                        What should I wear to yoga class?
                      </p>
                      <p className="text-sm text-orange-600">
                        Wear comfortable, breathable clothing that allows for
                        easy movement. You'll be practicing barefoot, so no
                        special shoes are required.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-red-800 mb-1">
                        How do I join an online class?
                      </p>
                      <p className="text-sm text-orange-600">
                        Once you sign up, you'll receive a Zoom or video link
                        via email 15-30 minutes before class. Make sure you have
                        a stable internet connection and a quiet space to
                        practice.
                      </p>
                    </div>

                    <div>
                      <p className="font-medium text-red-800 mb-1">
                        Do you offer private sessions or corporate yoga?
                      </p>
                      <p className="text-sm text-orange-600">
                        Yes! We provide one-on-one private yoga sessions and
                        tailored corporate wellness programs. Contact us
                        directly to schedule or learn more.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-red-800 mb-1">
                        Is yoga safe during pregnancy?
                      </p>
                      <p className="text-sm text-orange-600">
                        Yes-with your doctor's approval. We offer Prenatal Yoga
                        classes specifically designed for expectant mothers,
                        focusing on gentle movements, breathwork, and
                        relaxation.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-red-800 mb-1">
                        How often should I practice yoga?
                      </p>
                      <p className="text-sm text-orange-600">
                        Even practicing 2-3 times a week can bring noticeable
                        benefits. Daily practice, even short sessions, can
                        enhance flexibility, strength, and mental clarity.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
        </div>

        <div className="grid lg:grid-cols-1 gap-6 mt-4">
          <div className="space-y-8">
            <SmoothReveal delay={300}>
              <Card className="border-orange-100 bg-white/80">
                <CardContent className="p-6">
                  <h3 className="font-spartan text-xl font-medium text-red-800 mb-4">
                    📌 Please Note!
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-orange-600">
                        • Prices may vary depending on individual's health
                        history
                        <br />
                        • No refund policy 🚫
                        <br /> • You can reschedule your class at least 1 day
                        prior (within package validity)
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
        </div>

        {/* Additional Info */}
        <section className="mt-16 bg-white/50 rounded-lg p-8">
          <div className="text-center mb-8">
            <h2 className="font-spartan text-3xl font-light text-red-800 mb-4">
              New to Yoga?
            </h2>
            <p className="text-orange-600 max-w-2xl mx-auto">
              Don't worry! Everyone starts somewhere. We offer beginner-friendly
              classes and our instructors are always happy to help you modify
              poses to suit your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-orange-100 bg-white/80 text-center">
              <CardContent className="p-6">
                <h4 className="font-medium text-red-800 mb-2">
                  Deepen your practice
                </h4>
                <p className="text-sm text-orange-600">
                  Explore Asana Pranayama and Meditation in harmony
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-white/80 text-center">
              <CardContent className="p-6">
                <h4 className="font-medium text-red-800 mb-2">
                  Personal Guidance
                </h4>
                <p className="text-sm text-orange-600">
                  Our instructors provide individual attention
                </p>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-white/80 text-center">
              <CardContent className="p-6">
                <h4 className="font-medium text-red-800 mb-2">
                  Welcoming Community
                </h4>
                <p className="text-sm text-orange-600">
                  Join a supportive group of practitioners
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
