"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, Search, Utensils } from "lucide-react";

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
    <main className="min-h-screen bg-[#f7f8f3]">
      <header className="border-b border-[#e5e9e1] bg-white/80"><div className="shell flex h-[72px] items-center justify-between"><Link href="/" className="text-[21px] font-bold tracking-[-0.06em]">stride<span className="text-[#8b9a8e]">.</span></Link><Link href="/app" className="inline-flex items-center gap-2 text-xs font-semibold text-[#718071]"><ArrowLeft size={14}/> Assessment</Link></div></header>
      <div className="shell max-w-[980px] pb-20 pt-12">
        <p className="eyebrow text-[#718071]">NUTRITION INTELLIGENCE</p><h1 className="display mt-4 max-w-2xl text-5xl font-semibold md:text-[62px]">Understand what's in your food.</h1><p className="mt-5 max-w-2xl text-sm leading-7 text-[#69756e]">Search a food in Stride's built-in reference and inspect approximate nutrient information. The current catalogue is a small starter set; values vary by preparation, recipe and serving size.</p>
        <form onSubmit={search} className="mt-9 flex gap-2 rounded-2xl border border-[#e1e7dc] bg-white p-2 shadow-[0_15px_45px_rgba(35,62,45,.05)]"><div className="flex flex-1 items-center gap-3 pl-3"><Search size={18} className="text-[#89948c]"/><input value={query} onChange={e=>setQuery(e.target.value)} maxLength={100} placeholder="Search a food, e.g. boiled egg, brown rice, plantain…" className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-[#a0aaa2]"/></div><button type="submit" disabled={loading||query.trim().length<2} className="rounded-xl bg-[#244c3b] px-5 py-3 text-xs font-semibold text-white hover:bg-[#183b2c] disabled:opacity-40">{loading ? "Searching…" : "Search foods"}</button></form>
        {note && <p className="mt-5 rounded-xl border border-[#e3e9df] bg-white p-4 text-xs leading-6 text-[#718071]">{note}</p>}
        {foods.length>0 && <div className="mt-8"><div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-semibold">Food records</h2><span className="text-[11px] text-[#89948c]">{source}</span></div><div className="grid gap-3">{foods.map(food=><article key={food.id} className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-sm font-semibold">{food.name}</h3><p className="mt-1 text-[11px] text-[#89948c]">{food.brand ? food.brand+" · " : ""}{food.dataType} · {food.serving}</p></div><span className="rounded-full bg-[#f2f5ed] px-3 py-1 text-[10px] font-semibold text-[#657b60]">{food.id}</span></div><div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">{food.nutrients.map(n=><div key={n.name} className="rounded-xl bg-[#f7f8f3] p-3"><p className="text-[10px] text-[#89948c]">{n.name}</p><p className="mt-1 text-sm font-semibold">{n.amount===null ? "—" : Number(n.amount.toFixed(1))} <span className="text-[10px] font-normal text-[#89948c]">{n.unit}</span></p></div>)}</div></article>)}</div></div>}
        <div className="mt-10 rounded-2xl border border-[#e1e7dc] bg-white p-6"><div className="flex items-center gap-2 text-sm font-semibold"><Utensils size={17} className="text-[#55745e]"/> Reference values are not a meal plan</div><p className="mt-3 text-xs leading-6 text-[#89948c]">Nutrition needs depend on training load, body size, health, dietary pattern, culture, food access and personal goals. These built-in reference values are illustrative estimates, not verified laboratory or database results. Stride does not currently calculate calorie requirements, ideal weight or clinical diets. A sports dietitian can provide individualised advice, especially for endurance events, weight-class sports or medical needs.</p></div>
      </div>
    </main>
  );
}
