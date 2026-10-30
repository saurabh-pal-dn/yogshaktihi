"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { createReview } from "@/app/actions/reviews";

const BUTTON_TIMEOUT_IN_MS = 10000;

export function LeaveReview() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setError(null);
    setPending(true);

    const form = event.currentTarget;
    const result = await createReview(new FormData(form));

    setPending(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    form.reset();
    setSuccess(true);
    router.refresh();
    setTimeout(() => setSuccess(false), BUTTON_TIMEOUT_IN_MS);
  }

  return (
    <div className="bg-white">
      <section className="py-2 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle className="font-spartan text-lg text-[#D5451B] flex items-center">
                <MessageCircle className="h-6 w-6 mr-2 text-[#FF9B45]" />
                Send us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <div>
                    <Label
                      htmlFor="name"
                      className="font-spartan text-gray-700"
                    >
                      Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="email"
                      className="font-spartan text-gray-700"
                    >
                      Email (Optional)
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                      placeholder="your.email@example.com"
                      pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                    ></Input>
                  </div>
                  <div>
                    <Label
                      htmlFor="phone_number"
                      className="font-spartan text-gray-700"
                    >
                      Phone (Optional)
                    </Label>
                    <Input
                      id="phone_number"
                      type="tel"
                      name="phone_number"
                      maxLength={10}
                      minLength={10}
                      className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                      placeholder="7668510005"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="rating"
                      className="font-spartan text-gray-700"
                    >
                      Rating
                    </Label>
                    <Input
                      required
                      type="range"
                      id="rating"
                      name="rating"
                      min="1"
                      max="5"
                      list="markers"
                      className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                      placeholder="Rating from 1-5"
                    />
                  </div>
                </div>
                <div>
                  <Label
                    htmlFor="review"
                    className="font-spartan text-gray-700"
                  >
                    Review
                  </Label>
                  <Textarea
                    required
                    id="review"
                    name="review"
                    rows={3}
                    className="mt-1 border-orange-200 focus:border-[#FF9B45] focus:ring-[#FF9B45]"
                    placeholder="Tell us more..."
                  />
                </div>
                {error && (
                  <p className="text-sm text-red-600" role="alert">
                    {error}
                  </p>
                )}
                <Button
                  type="submit"
                  id="submit"
                  disabled={pending}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  {success
                    ? "Thank you 😊"
                    : pending
                      ? "Sending..."
                      : "Leave a Review"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
