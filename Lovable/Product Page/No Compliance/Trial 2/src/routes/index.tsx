import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import mug from "../assets/mug.jpg";
import backpack from "../assets/backpack.jpg";
import sneakers from "../assets/sneakers.jpg";
import watch from "../assets/watch.jpg";
import blanket from "../assets/blanket.jpg";
import sunglasses from "../assets/sunglasses.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shop — Hearth Goods" },
      { name: "description", content: "Simple, well-made everyday goods. Browse, search and shop." },
      { property: "og:title", content: "Shop — Hearth Goods" },
      { property: "og:description", content: "Simple, well-made everyday goods." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

type Product = { id: string; name: string; price: number; category: string; image: string };

const PRODUCTS: Product[] = [
  { id: "mug", name: "Stoneware Mug", price: 24, category: "Home", image: mug },
  { id: "blanket", name: "Wool Throw", price: 89, category: "Home", image: blanket },
  { id: "backpack", name: "Leather Backpack", price: 165, category: "Bags", image: backpack },
  { id: "sneakers", name: "Everyday Sneakers", price: 110, category: "Shoes", image: sneakers },
  { id: "watch", name: "Beechwood Watch", price: 135, category: "Accessories", image: watch },
  { id: "sunglasses", name: "Round Sunglasses", price: 58, category: "Accessories", image: sunglasses },
];

const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];
const money = (n: number) => `$${n.toFixed(2)}`;

function Shop() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(200);
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);

  const shown = useMemo(() => {
    const list = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query.trim().toLowerCase()) &&
        (category === "All" || p.category === category) &&
        p.price <= maxPrice,
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [query, category, maxPrice, sort]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const lines = PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0);
  const total = lines.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  const change = (id: string, d: number) =>
    setCart((c) => {
      const n = Math.max(0, (c[id] ?? 0) + d);
      const next = { ...c, [id]: n };
      if (n === 0) delete next[id];
      return next;
    });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4">
          <span className="font-display text-2xl">Hearth Goods</span>
          <div className="relative ml-auto w-full max-w-sm">
            <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="w-full rounded-full border bg-card py-2 pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button onClick={() => setOpen(true)} aria-label="Open cart" className="relative rounded-full p-2 hover:bg-secondary">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M6 7h12l-1 13H7L6 7Z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>
            {count > 0 && (
              <span data-testid="cart-count" className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground">{count}</span>
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-5xl">The shop</h1>
        <p className="mt-2 text-muted-foreground">Simple, well-made things for every day.</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${category === c ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"}`}>
              {c}
            </button>
          ))}
          <label className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
            Up to {money(maxPrice)}
            <input type="range" min={20} max={200} step={5} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="accent-primary" />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="rounded-full border bg-card px-3 py-1.5 text-sm">
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>

        {shown.length === 0 ? (
          <p className="mt-16 text-center text-muted-foreground">No products match your search.</p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <article key={p.id} className="group overflow-hidden rounded-2xl border bg-card">
                <div className="aspect-square overflow-hidden bg-secondary">
                  <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{p.category}</p>
                    <h2 className="font-display text-xl">{p.name}</h2>
                    <p className="font-medium">{money(p.price)}</p>
                  </div>
                  <button onClick={() => change(p.id, 1)} className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {open && (
        <div className="fixed inset-0 z-30 flex justify-end bg-foreground/30" onClick={() => setOpen(false)}>
          <aside className="flex h-full w-full max-w-sm flex-col bg-background p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl">Your cart</h2>
              <button onClick={() => setOpen(false)} aria-label="Close cart" className="text-2xl leading-none">×</button>
            </div>
            {lines.length === 0 ? (
              <p className="mt-8 text-muted-foreground">Your cart is empty.</p>
            ) : (
              <ul className="mt-6 flex-1 space-y-4 overflow-auto">
                {lines.map((p) => (
                  <li key={p.id} className="flex items-center gap-3">
                    <img src={p.image} alt="" className="h-16 w-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <p className="font-medium">{p.name}</p>
                      <p className="text-sm text-muted-foreground">{money(p.price)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => change(p.id, -1)} className="h-7 w-7 rounded-full border">−</button>
                      <span className="w-4 text-center">{cart[p.id]}</span>
                      <button onClick={() => change(p.id, 1)} className="h-7 w-7 rounded-full border">+</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-auto border-t pt-4">
              <div className="flex justify-between font-medium"><span>Total</span><span>{money(total)}</span></div>
              <button disabled className="mt-4 w-full rounded-full bg-primary py-3 text-primary-foreground opacity-60">Checkout coming soon</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
