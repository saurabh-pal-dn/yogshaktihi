import { MessageCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { createClient } from "@supabase/supabase-js";

const BUTTON_TIMEOUT_IN_MS = 10000;

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const handleSubmit = async (event: {
  preventDefault: () => void;
  currentTarget: HTMLFormElement | undefined;
}) => {
  const button = document.getElementById("submit");
  if (!button) return;
  const originalText = button?.textContent;
  button.textContent = "Thank you 😊";
  button.disabled = true;
  setTimeout(function () {
    button.textContent = originalText;
  }, BUTTON_TIMEOUT_IN_MS);
  event.preventDefault();
  const formData: FormData = new FormData(event.currentTarget);
  const data_to_input = {
    created_at: new Date().toISOString(),
    name: formData.get("name"),
    review: formData.get("review"),
    rating: formData.get("rating"),
    phone_number: formData.get("phone_number") || "",
    email: formData.get("email") || "",
  };
  const { error } = await supabase.from("reviews").insert(data_to_input);
  if (error) {
    console.error("Error inserting data:", error?.message);
    return null;
  }
  console.log("Data inserted successfully");
};

export function LeaveReview() {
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
                <Button
                  type="submit"
                  id="submit"
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Leave a Review
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
