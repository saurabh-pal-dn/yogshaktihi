"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Heart, Users } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { SmoothReveal } from "@/components/smooth-reveal";
import { Footer } from "@/components/footer";

const images = [
  "home/1.webp",
  "home/2.jpg",
  "home/4.webp",
  "home/5.webp",
  "home/6.jpeg",
  "home/7.jpg",
  "home/9.webp",
  "home/3.jpg",
  "home/10.jpeg",
  "home/12.webp",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center">
            <h1 className="font-spartan text-3xl md:text-6xl font-bold text-red-800 mb-6">
              Where Energy Meets Purpose
            </h1>
            <p className="text-xl text-orange-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              A space to reconnect, rebalance, and rediscover yourself.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/about">
                <Button
                  size="lg"
                  className="bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan px-8 py-3"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </SmoothReveal>
        </div>
        {/* Image Gallery Section */}
        <div className="mt-16 ml-4 mr-4">
          <SmoothReveal>
            <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-orange-300 scrollbar-track-orange-100">
              <div
                className="flex gap-8 transition-transform duration-500 ease-in-out"
                style={{ minWidth: "900px" }}
              >
                {images.map((src, idx) => (
                  <div
                    key={src}
                    className="relative min-w-[300px] h-[420px] rounded-xl overflow-hidden shadow-lg bg-white flex-shrink-0 animate-fade-in image-fade-blur"
                    style={{
                      animationDelay: `${idx * 100}ms`,
                      animationDuration: "800ms",
                    }}
                  >
                    <img
                      src={src}
                      alt={`Yoga ${idx + 1}`}
                      className="absolute w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      data-idx={idx}
                    />
                  </div>
                ))}
              </div>
            </div>
            <style jsx>{`
              @keyframes fade-in {
                from {
                  opacity: 0;
                  transform: translateY(30px) scale(0.95);
                }
                to {
                  opacity: 1;
                  transform: translateY(0) scale(1);
                }
              }
              .animate-fade-in {
                animation-name: fade-in;
                animation-fill-mode: both;
              }
              /* Custom scrollbar styles */
              .scrollbar-thin {
                scrollbar-width: thin;
              }
              .scrollbar-thumb-orange-300::-webkit-scrollbar-thumb {
                background: #fdba74;
                border-radius: 8px;
              }
              .scrollbar-track-orange-100::-webkit-scrollbar-track {
                background: #fff7ed;
                border-radius: 8px;
              }
              .overflow-x-auto::-webkit-scrollbar {
                height: 8px;
              }
              /* Fade and blur images out of frame */
              .image-fade-blur {
                transition:
                  filter 0.4s,
                  opacity 0.4s;
              }
              .image-fade-blur.out-of-frame {
                filter: blur(6px) grayscale(60%);
                opacity: 0.4;
              }
            `}</style>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                (() => {
                  function updateImageFocus() {
                    const images = document.querySelectorAll('.image-fade-blur');
                    images.forEach(img => {
                      const rect = img.getBoundingClientRect();
                      const inFrame =
                        rect.right > 0 &&
                        rect.left < window.innerWidth &&
                        rect.left + rect.width > 0 &&
                        rect.right - rect.width < window.innerWidth;
                      if (inFrame) {
                        img.classList.remove('out-of-frame');
                      } else {
                        img.classList.add('out-of-frame');
                      }
                    });
                  }
                  const container = document.querySelector('.overflow-x-auto');
                  if (container) {
                    container.addEventListener('scroll', updateImageFocus);
                    window.addEventListener('resize', updateImageFocus);
                    setTimeout(updateImageFocus, 100);
                  }
                })();
              `,
              }}
            />
          </SmoothReveal>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#fef3f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmoothReveal className="text-center mb-16">
            <h2 className="font-league text-4xl font-bold text-[#D5451B] mb-4">
              Why Choose YogShaktihi?
            </h2>
          </SmoothReveal>

          <div className="grid md:grid-cols-3 gap-8">
            <SmoothReveal delay={100}>
              <Card className="border-orange-200 bg-[#fff5ef] hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Leaf className="h-8 w-8 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">
                    Personal Guidance
                  </h3>
                  <p className="font-spartan text-gray-600">
                    Come as you are, grow at your pace. Join as per your
                    suitable time in flexible batches.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="border-orange-200 bg-[#fff5ef] hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Leaf className="h-8 w-8 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">
                    Personal Guidance
                  </h3>
                  <p className="font-spartan text-gray-600">
                    Come as you are, grow at your pace. Join as per your
                    suitable time in flexible batches.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={200}>
              <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="h-8 w-8 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">
                    Mindful Practice
                  </h3>
                  <p className="font-spartan text-gray-600">
                    Where movement meets mindfulness.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>

            <SmoothReveal delay={300}>
              <Card className="border-orange-200   hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="h-8 w-8 text-[#FF9B45]" />
                  </div>
                  <h3 className="font-spartan text-xl font-semibold text-[#D5451B] mb-4">
                    Expert Instructors
                  </h3>
                  <p className="font-spartan text-gray-600">
                    Learn from certified yoga teachers with years of experience
                    and passion for wellness.
                  </p>
                </CardContent>
              </Card>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <SmoothReveal>
            <h2 className="font-spartan text-3xl font-light text-red-800 mb-6">
              Ready to Begin Your Journey?
            </h2>
          </SmoothReveal>
          <SmoothReveal delay={200}>
            <p className="text-lg text-orange-600 mb-8 max-w-xl mx-auto">
              Join our welcoming community and discover the peace and strength
              that yoga brings to your life.
            </p>
            <Link href="/schedule">
              <Button
                size="lg"
                className="bg-[#D5451B] hover:bg-[#B8391A] text-white font-spartan px-8 py-3"
              >
                Get Started Today
              </Button>
            </Link>
          </SmoothReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
