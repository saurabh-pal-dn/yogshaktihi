"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { insertReview } from "@/lib/db";

const BaseSchema = z.object({
  name: z.string().trim().min(1).max(80),
  rating: z.coerce.number().int().min(1).max(5),
  text: z.string().trim().min(1).max(2000),
});

const EmailSchema = z.string().email();
const PhoneSchema = z.string().regex(/^\d{10}$/);

export async function createReview(formData: FormData) {
  const parsed = BaseSchema.safeParse({
    name: formData.get("name"),
    rating: formData.get("rating"),
    text: formData.get("review"),
  });

  if (!parsed.success) {
    return {
      ok: false as const,
      error: "Please fill in your name, a rating, and a review.",
    };
  }

  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone_number") ?? "").trim();

  if (email && !EmailSchema.safeParse(email).success) {
    return { ok: false as const, error: "Please enter a valid email address." };
  }
  if (phone && !PhoneSchema.safeParse(phone).success) {
    return { ok: false as const, error: "Phone number must be 10 digits." };
  }

  try {
    await insertReview({
      name: parsed.data.name,
      rating: parsed.data.rating,
      text: parsed.data.text,
      email: email || null,
      phone: phone || null,
    });
  } catch (err) {
    console.error("Failed to insert review:", err);
    return {
      ok: false as const,
      error: "Something went wrong. Please try again.",
    };
  }

  revalidatePath("/testimonials");
  return { ok: true as const };
}
