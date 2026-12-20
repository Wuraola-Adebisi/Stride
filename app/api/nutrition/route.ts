import { NextResponse } from "next/server";
import { searchFoods } from "@/lib/foods";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const limit = rateLimit(clientKey(request, "nutrition"), 60, 60 * 1000);
  if (!limit.ok) return NextResponse.json({ error: "Too many searches. Try again shortly." }, { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } });
  const query = new URL(request.url).searchParams.get("q")?.trim().toLowerCase();
  if (!query || query.length < 2 || query.length > 100) return NextResponse.json({ error: "Enter a food name between 2 and 100 characters." }, { status: 400 });
  const foods = searchFoods(query).map((food) => ({
    id: food.id, name: food.name, brand: null, dataType: "Stride reference estimate", serving: food.serving,
    nutrients: [
      { name: "Energy", amount: food.energy, unit: "kcal" },
      { name: "Protein", amount: food.protein, unit: "g" },
      { name: "Carbohydrate", amount: food.carbohydrate, unit: "g" },
      { name: "Total lipid (fat)", amount: food.fat, unit: "g" },
    ],
  }));
  return NextResponse.json({ foods, source: "Stride Food Library", note: "Nutrition values are estimates and vary with variety, recipe, preparation and portion size. Use them as a guide, not a personalised meal plan." });
}
