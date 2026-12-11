"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Search, Utensils } from "lucide-react";

type Food = { id: string; name: string; brand: string | null; dataType: string; serving: string; nutrients: { name: string; amount: number | null; unit: string }[] };

export default function NutritionPage() {
  const [query, setQuery] = useState("");
  const [foods, setFoods] = useState<Food[]>([]);
  const [source, setSource] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  async function search(event: FormEvent) {
    event.preventDefault();
    if (query.trim().length < 2 || loading) return;
    setLoading(true);
    setNote("");
    setFoods([]);
    try {
      const response = await fetch("/api/nutrition?q=" + encodeURIComponent(query.trim()));
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Food search failed.");
      setFoods(data.foods || []);
      setSource(data.source || "");
      setNote(data.note || "");
      if (!data.foods?.length) setNote("No matching food records found. Try a broader food name or a different spelling.");
    } catch (error) {
      setNote(error instanceof Error ? error.message : "Food search failed. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen">
      <div className="shell max-w-[980px] pb-20 pt-12">
        <h1 className="display max-w-2xl text-[40px] sm:text-[56px]">Understand what's in your food</h1><p className="mt-5 max-w-2xl text-sm leading-7 text-muted">Search a food in Stride's built-in reference and inspect approximate nutrient information. The current catalogue is a small starter set; values vary by preparation, recipe and serving size.</p>
        <form onSubmit={search} className="mt-9 flex gap-2 rounded-card border border-line bg-surface p-2 shadow-panel"><div className="flex flex-1 items-center gap-3 pl-3"><Search size={18} className="text-faint"/><input aria-label="Food name" type="search" value={query} onChange={e=>setQuery(e.target.value)} maxLength={100} placeholder="Search a food, e.g. boiled egg, brown rice, plantain…" className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-faint"/></div><button type="submit" disabled={loading||query.trim().length<2} className="rounded-field bg-brand px-5 py-3 text-sm font-medium text-white hover:bg-brand-deep disabled:opacity-40">{loading ? "Searching…" : "Search foods"}</button></form>
        {note && <p className="mt-5 rounded-field border border-line bg-surface p-4 text-sm leading-6 text-muted">{note}</p>}
        {foods.length>0 && <div className="mt-8"><div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-medium">Food records</h2><span className="text-sm text-faint">{source}</span></div><div className="grid gap-3">{foods.map(food=><article key={food.id} className="rounded-card border border-line bg-surface p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-sm font-medium">{food.name}</h3><p className="mt-1 text-sm text-faint">{food.brand ? food.brand+" · " : ""}{food.dataType} · {food.serving}</p></div><span className="rounded-full bg-sunken px-3 py-1 text-sm font-medium text-muted">{food.id}</span></div><div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">{food.nutrients.map(n=><div key={n.name} className="rounded-field bg-ground p-3"><p className="text-sm text-faint">{n.name}</p><p className="mt-1 text-sm font-medium">{n.amount===null ? "—" : Number(n.amount.toFixed(1))} <span className="text-sm font-normal text-faint">{n.unit}</span></p></div>)}</div></article>)}</div></div>}
        <div className="mt-10 rounded-card border border-line bg-surface p-6"><div className="flex items-center gap-2 text-sm font-medium"><Utensils size={17} className="text-brand"/> Reference values are not a meal plan</div><p className="mt-3 text-sm leading-6 text-faint">Nutrition needs depend on training load, body size, health, dietary pattern, culture, food access and personal goals. These built-in reference values are illustrative estimates, not verified laboratory or database results. Stride does not currently calculate calorie requirements, ideal weight or clinical diets. A sports dietitian can provide individualised advice, especially for endurance events, weight-class sports or medical needs.</p></div>
      </div>
    </main>
  );
}
