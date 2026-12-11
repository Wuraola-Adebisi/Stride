import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const apiKey = process.env.USDA_FDC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Food lookup is not configured yet. Add USDA_FDC_API_KEY to the server environment." }, { status: 503 });
  }

  const query = new URL(request.url).searchParams.get("q")?.trim();
  if (!query || query.length < 2 || query.length > 100) {
    return NextResponse.json({ error: "Enter a food name between 2 and 100 characters." }, { status: 400 });
  }

  try {
    const response = await fetch("https://api.nal.usda.gov/fdc/v1/foods/search?api_key=" + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, pageSize: 8, dataType: ["Foundation", "SR Legacy", "Branded"] }),
      signal: AbortSignal.timeout(12000),
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      console.error("USDA FoodData Central request failed", response.status);
      return NextResponse.json({ error: "Food data is temporarily unavailable. Please try again." }, { status: 502 });
    }

    const data = await response.json();
    const foods = (data.foods || []).map((food: any) => {
      const wanted = new Set([1008, 1003, 1005, 1004]);
      const nutrients = (food.foodNutrients || [])
        .filter((item: any) => wanted.has(item.nutrientId))
        .map((item: any) => ({
          name: item.nutrientName,
          amount: typeof item.value === "number" ? item.value : null,
          unit: item.unitName || "g",
        }));
      return {
        id: food.fdcId,
        name: food.description,
        brand: food.brandOwner || null,
        dataType: food.dataType,
        serving: food.servingSize ? food.servingSize + " " + (food.servingSizeUnit || "") : "Per 100 g / database reference",
        nutrients,
      };
    });

    return NextResponse.json({ foods, source: "USDA FoodData Central", note: "Values depend on the selected food record and serving basis. Check the record before using it for meal planning." });
  } catch (error) {
    console.error("Food lookup error", error);
    return NextResponse.json({ error: "Could not reach the food database. Check your connection and try again." }, { status: 502 });
  }
}
