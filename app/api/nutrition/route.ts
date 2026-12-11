import { NextResponse } from "next/server";

export const runtime = "nodejs";

type FoodRecord = { id: string; name: string; aliases: string[]; serving: string; energy: number; protein: number; carbohydrate: number; fat: number };
const FOODS: FoodRecord[] = [
  { id: "food-001", name: "Boiled egg", aliases: ["egg", "eggs"], serving: "1 large egg (about 50 g)", energy: 155, protein: 12.6, carbohydrate: 1.1, fat: 10.6 },
  { id: "food-002", name: "Cooked white rice", aliases: ["white rice", "rice"], serving: "100 g cooked", energy: 130, protein: 2.7, carbohydrate: 28.2, fat: 0.3 },
  { id: "food-017", name: "Cooked brown rice", aliases: ["brown rice"], serving: "100 g cooked", energy: 123, protein: 2.7, carbohydrate: 25.6, fat: 1 },
  { id: "food-003", name: "Boiled plantain", aliases: ["plantain", "cooked plantain"], serving: "100 g cooked", energy: 116, protein: 0.8, carbohydrate: 31.2, fat: 0.2 },
  { id: "food-004", name: "Boiled yam", aliases: ["yam", "cooked yam"], serving: "100 g cooked", energy: 116, protein: 1.5, carbohydrate: 27.5, fat: 0.1 },
  { id: "food-005", name: "Cooked beans", aliases: ["beans", "black-eyed peas", "ewa"], serving: "100 g cooked", energy: 116, protein: 7.7, carbohydrate: 20.8, fat: 0.5 },
  { id: "food-006", name: "Grilled chicken breast", aliases: ["chicken", "chicken breast"], serving: "100 g cooked", energy: 165, protein: 31, carbohydrate: 0, fat: 3.6 },
  { id: "food-007", name: "Oats, cooked with water", aliases: ["oats", "oatmeal"], serving: "100 g cooked", energy: 71, protein: 2.5, carbohydrate: 12, fat: 1.5 },
  { id: "food-008", name: "Avocado", aliases: ["pear", "avocado pear"], serving: "100 g edible portion", energy: 160, protein: 2, carbohydrate: 8.5, fat: 14.7 },
  { id: "food-009", name: "Plain whole milk yoghurt", aliases: ["yoghurt", "yogurt"], serving: "100 g", energy: 61, protein: 3.5, carbohydrate: 4.7, fat: 3.3 },
  { id: "food-010", name: "Sweet potato, boiled", aliases: ["sweet potato"], serving: "100 g cooked", energy: 76, protein: 1.4, carbohydrate: 17.7, fat: 0.1 },
  { id: "food-011", name: "Orange", aliases: ["oranges"], serving: "100 g edible portion", energy: 47, protein: 0.9, carbohydrate: 11.8, fat: 0.1 },
  { id: "food-012", name: "Groundnuts, roasted", aliases: ["groundnut", "peanuts", "peanut"], serving: "100 g", energy: 587, protein: 24.4, carbohydrate: 21.3, fat: 49.7 },
  { id: "food-013", name: "Whole wheat bread", aliases: ["wheat bread", "bread"], serving: "100 g", energy: 247, protein: 13, carbohydrate: 41, fat: 4.2 },
  { id: "food-014", name: "Salmon, cooked", aliases: ["salmon", "fish"], serving: "100 g cooked", energy: 206, protein: 22.1, carbohydrate: 0, fat: 12.4 },
  { id: "food-015", name: "Banana", aliases: ["bananas"], serving: "100 g edible portion", energy: 89, protein: 1.1, carbohydrate: 22.8, fat: 0.3 },
  { id: "food-016", name: "Cooked sweet corn", aliases: ["corn", "maize"], serving: "100 g cooked", energy: 96, protein: 3.4, carbohydrate: 21, fat: 1.5 }
];

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim().toLowerCase();
  if (!query || query.length < 2 || query.length > 100) return NextResponse.json({ error: "Enter a food name between 2 and 100 characters." }, { status: 400 });
  const terms = query.split(/\s+/).filter(Boolean);
  const foods = FOODS.map((food) => {
    const haystack = [food.name, ...food.aliases].join(" ").toLowerCase();
    const score = terms.reduce((total, term) => total + (haystack.includes(term) ? 1 : 0), 0);
    return { food, score };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 8).map(({ food }) => ({
    id: food.id, name: food.name, brand: null, dataType: "Stride reference estimate", serving: food.serving,
    nutrients: [
      { name: "Energy", amount: food.energy, unit: "kcal" },
      { name: "Protein", amount: food.protein, unit: "g" },
      { name: "Carbohydrate", amount: food.carbohydrate, unit: "g" },
      { name: "Total lipid (fat)", amount: food.fat, unit: "g" }
    ]
  }));
  return NextResponse.json({ foods, source: "Stride built-in reference", note: "Illustrative average values only. Actual nutrition varies with variety, recipe, preparation and portion size. These mock records are not a verified food-composition database or a personalised meal plan." });
}