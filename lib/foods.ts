export type FoodRecord = { id: string; name: string; aliases: string[]; serving: string; energy: number; protein: number; carbohydrate: number; fat: number };

/**
 * Stride reference estimates, per the serving shown. Values are rounded
 * figures for typical preparations in line with public food-composition tables
 * and vary with variety, brand, recipe and portion size.
 */
export const FOODS: FoodRecord[] = [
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
  { id: "food-016", name: "Cooked sweet corn", aliases: ["corn", "maize"], serving: "100 g cooked", energy: 96, protein: 3.4, carbohydrate: 21, fat: 1.5 },
  { id: "food-018", name: "Cooked white pasta", aliases: ["pasta", "spaghetti", "macaroni"], serving: "100 g cooked", energy: 158, protein: 5.8, carbohydrate: 30.9, fat: 0.9 },
  { id: "food-019", name: "Boiled potato", aliases: ["potato", "potatoes", "irish potato"], serving: "100 g cooked", energy: 87, protein: 1.9, carbohydrate: 20.1, fat: 0.1 },
  { id: "food-020", name: "Cooked quinoa", aliases: ["quinoa"], serving: "100 g cooked", energy: 120, protein: 4.4, carbohydrate: 21.3, fat: 1.9 },
  { id: "food-021", name: "Cooked lentils", aliases: ["lentils", "lentil"], serving: "100 g cooked", energy: 116, protein: 9, carbohydrate: 20.1, fat: 0.4 },
  { id: "food-022", name: "Cooked chickpeas", aliases: ["chickpeas", "garbanzo"], serving: "100 g cooked", energy: 164, protein: 8.9, carbohydrate: 27.4, fat: 2.6 },
  { id: "food-023", name: "Cooked lean beef mince", aliases: ["beef", "ground beef", "mince"], serving: "100 g cooked", energy: 217, protein: 26.1, carbohydrate: 0, fat: 11.7 },
  { id: "food-024", name: "Canned tuna in water", aliases: ["tuna"], serving: "100 g drained", energy: 116, protein: 25.5, carbohydrate: 0, fat: 0.8 },
  { id: "food-025", name: "Cooked cod", aliases: ["cod", "white fish"], serving: "100 g cooked", energy: 105, protein: 22.8, carbohydrate: 0, fat: 0.9 },
  { id: "food-026", name: "Firm tofu", aliases: ["tofu", "bean curd"], serving: "100 g", energy: 144, protein: 17.3, carbohydrate: 2.8, fat: 8.7 },
  { id: "food-027", name: "Whole cow's milk", aliases: ["milk", "whole milk"], serving: "100 ml", energy: 61, protein: 3.2, carbohydrate: 4.8, fat: 3.3 },
  { id: "food-028", name: "Plain Greek yoghurt, fat free", aliases: ["greek yoghurt", "greek yogurt"], serving: "100 g", energy: 59, protein: 10.2, carbohydrate: 3.6, fat: 0.4 },
  { id: "food-029", name: "Cottage cheese", aliases: ["cottage", "curd cheese"], serving: "100 g", energy: 98, protein: 11.1, carbohydrate: 3.4, fat: 4.3 },
  { id: "food-030", name: "Almonds", aliases: ["almond", "nuts"], serving: "100 g", energy: 579, protein: 21.2, carbohydrate: 21.6, fat: 49.9 },
  { id: "food-031", name: "Peanut butter", aliases: ["peanut butter", "groundnut paste"], serving: "100 g", energy: 588, protein: 25, carbohydrate: 20, fat: 50 },
  { id: "food-032", name: "Olive oil", aliases: ["oil", "cooking oil"], serving: "100 g", energy: 884, protein: 0, carbohydrate: 0, fat: 100 },
  { id: "food-033", name: "Apple", aliases: ["apples"], serving: "100 g edible portion", energy: 52, protein: 0.3, carbohydrate: 13.8, fat: 0.2 },
  { id: "food-034", name: "Mango", aliases: ["mangoes"], serving: "100 g edible portion", energy: 60, protein: 0.8, carbohydrate: 15, fat: 0.4 },
  { id: "food-035", name: "Pineapple", aliases: ["pineapples"], serving: "100 g edible portion", energy: 50, protein: 0.5, carbohydrate: 13.1, fat: 0.1 },
  { id: "food-036", name: "Watermelon", aliases: ["melon"], serving: "100 g edible portion", energy: 30, protein: 0.6, carbohydrate: 7.6, fat: 0.2 },
  { id: "food-037", name: "Broccoli, cooked", aliases: ["broccoli", "greens", "vegetables"], serving: "100 g cooked", energy: 35, protein: 2.4, carbohydrate: 7.2, fat: 0.4 },
  { id: "food-038", name: "Spinach, cooked", aliases: ["spinach", "greens", "efo", "vegetables"], serving: "100 g cooked", energy: 23, protein: 3, carbohydrate: 3.8, fat: 0.3 },
  { id: "food-039", name: "Tomato", aliases: ["tomatoes"], serving: "100 g edible portion", energy: 18, protein: 0.9, carbohydrate: 3.9, fat: 0.2 },
  { id: "food-040", name: "Cassava, boiled", aliases: ["cassava", "manioc", "tapioca root"], serving: "100 g cooked", energy: 160, protein: 1.4, carbohydrate: 38.1, fat: 0.3 },
  { id: "food-041", name: "Cooked millet", aliases: ["millet", "pearl millet"], serving: "100 g cooked", energy: 119, protein: 3.5, carbohydrate: 23.7, fat: 1 },
  { id: "food-042", name: "Honey", aliases: ["honey syrup"], serving: "100 g", energy: 304, protein: 0.3, carbohydrate: 82.4, fat: 0 },
  { id: "food-043", name: "Dates", aliases: ["date", "medjool"], serving: "100 g edible portion", energy: 277, protein: 1.8, carbohydrate: 75, fat: 0.2 },
  { id: "food-044", name: "Rolled oats, dry", aliases: ["oats dry", "porridge oats"], serving: "100 g dry", energy: 389, protein: 16.9, carbohydrate: 66.3, fat: 6.9 },
  { id: "food-045", name: "Sardines, canned in oil", aliases: ["sardine", "sardines", "fish"], serving: "100 g drained", energy: 208, protein: 24.6, carbohydrate: 0, fat: 11.5 },
];

export function searchFoods(query: string, limit = 8): FoodRecord[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return FOODS.map((food) => {
    const name = food.name.toLowerCase();
    const aliases = food.aliases.map((alias) => alias.toLowerCase());
    let score = 0;
    for (const term of terms) {
      if (name.split(/[\s,]+/).includes(term)) score += 3;
      else if (aliases.includes(term)) score += 3;
      else if (name.includes(term)) score += 2;
      else if (aliases.some((alias) => alias.includes(term))) score += 1;
    }
    return { food, score };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score || a.food.name.localeCompare(b.food.name)).slice(0, limit).map((item) => item.food);
}
