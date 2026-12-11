import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ShoppingBag, Plus, Minus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shop All — Hearth & Field" },
      { name: "description", content: "Browse thoughtfully made goods: search, filter by category and price, and add to your cart." },
      { property: "og:title", content: "Shop All — Hearth & Field" },
      { property: "og:description", content: "Browse thoughtfully made goods for everyday life." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Store,
});

type Product = { id: string; name: string; price: number; category: string; image: string; alt: string };
const img = (id: string) => `https://images.unsplash.com/${id}?w=600&q=75&auto=format&fit=crop`;
const PRODUCTS: Product[] = [
  { id: "1", name: "Classic Leather Watch", price: 189, category: "Accessories", image: img("photo-1523275335684-37898b6baf30"), alt: "Minimal white-faced watch with a leather strap" },
  { id: "2", name: "Studio Headphones", price: 249, category: "Electronics", image: img("photo-1505740420928-5e560c06d30e"), alt: "Over-ear headphones on a yellow background" },
  { id: "3", name: "Crimson Runner", price: 120, category: "Footwear", image: img("photo-1542291026-7eec264c27ff"), alt: "Red running sneaker" },
  { id: "4", name: "Instant Camera", price: 95, category: "Electronics", image: img("photo-1526170375885-4d8ecf77b99f"), alt: "Vintage-style camera on a teal background" },
  { id: "5", name: "Tortoise Sunglasses", price: 65, category: "Accessories", image: img("photo-1572635196237-14b3f281503f"), alt: "Pair of sunglasses with dark lenses" },
  { id: "6", name: "Everyday Sneaker", price: 85, category: "Footwear", image: img("photo-1491553895911-0055eca6402d"), alt: "Pair of grey and white sneakers" },
  { id: "7", name: "Amber Eau de Parfum", price: 78, category: "Beauty", image: img("photo-1585386959984-a4155224a1ad"), alt: "Glass perfume bottle" },
  { id: "8", name: "Canvas Daypack", price: 110, category: "Accessories", image: img("photo-1553062407-98eeb64c6a62"), alt: "Canvas backpack" },
];
const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];
const PRICES = [
  { label: "Any price", max: Infinity },
  { label: "Under $100", max: 100 },
  { label: "Under $150", max: 150 },
];
const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

function Store() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(Infinity);
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [announce, setAnnounce] = useState("");

  const results = useMemo(() => {
    const list = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query.trim().toLowerCase()) &&
        (category === "All" || p.category === category) &&
        p.price < maxPrice,
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [query, category, maxPrice, sort]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const items = PRODUCTS.filter((p) => cart[p.id]);
  const total = items.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);

  const change = (p: Product, d: number) => {
    setCart((c) => {
      const n = Math.max(0, (c[p.id] ?? 0) + d);
      const next = { ...c, [p.id]: n };
      if (!n) delete next[p.id];
      return next;
    });
    setAnnounce(d > 0 ? `${p.name} added to cart.` : `${p.name} quantity reduced.`);
  };

  return (
    <div className="min-h-screen">
      <a href="#products" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to products
      </a>
      <p className="sr-only" role="status" aria-live="polite">{announce}</p>

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4">
          <span className="font-display text-xl font-bold text-primary md:text-2xl">Hearth &amp; Field</span>
          <form role="search" className="relative ml-auto flex-1 max-w-md" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="search" className="sr-only">Search products</label>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              id="search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              className="h-11 w-full rounded-full border border-input bg-card pl-10 pr-4 text-sm placeholder:text-muted-foreground"
            />
          </form>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="relative min-h-11 min-w-11 rounded-full" aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}>
                <ShoppingBag aria-hidden="true" />
                {count > 0 && (
                  <span aria-hidden="true" className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {count}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="flex flex-col">
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">Your cart</SheetTitle>
                <SheetDescription>{count ? `${count} ${count === 1 ? "item" : "items"}` : "Your cart is empty."}</SheetDescription>
              </SheetHeader>
              <ul className="flex-1 space-y-4 overflow-y-auto px-4">
                {items.map((p) => (
                  <li key={p.id} className="flex gap-3">
                    <img src={p.image} alt="" className="size-16 rounded-md object-cover" />
                    <div className="flex-1">
                      <p className="font-medium">{p.name}</p>
                      <p className="text-sm text-muted-foreground">{fmt(p.price)}</p>
                      <div className="mt-1 flex items-center gap-1">
                        <Button variant="outline" size="icon" className="size-8" aria-label={`Decrease ${p.name} quantity`} onClick={() => change(p, -1)}>
                          {(cart[p.id] ?? 0) > 1 ? <Minus aria-hidden="true" /> : <Trash2 aria-hidden="true" />}
                        </Button>
                        <span className="w-8 text-center" aria-label={`Quantity ${cart[p.id]}`}>{cart[p.id]}</span>
                        <Button variant="outline" size="icon" className="size-8" aria-label={`Increase ${p.name} quantity`} onClick={() => change(p, 1)}>
                          <Plus aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              {count > 0 && (
                <div className="border-t border-border p-4">
                  <p className="mb-3 flex justify-between font-semibold"><span>Subtotal</span><span>{fmt(total)}</span></p>
                  <Button className="h-11 w-full">Checkout</Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="font-display text-4xl font-bold md:text-5xl">Shop all</h1>
        <p className="mt-2 text-muted-foreground">Thoughtfully made goods for everyday life.</p>

        <section aria-label="Filters" className="mt-8 flex flex-wrap items-end gap-6 border-y border-border py-5">
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Category</legend>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className="min-h-11 rounded-full border border-input px-4 text-sm font-medium transition-colors hover:bg-secondary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                >
                  {c}
                </button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="price" className="mb-2 block text-sm font-semibold">Price</label>
            <select id="price" value={String(maxPrice)} onChange={(e) => setMaxPrice(Number(e.target.value))} className="h-11 rounded-md border border-input bg-card px-3 text-sm">
              {PRICES.map((p) => <option key={p.label} value={String(p.max)}>{p.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="sort" className="mb-2 block text-sm font-semibold">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="h-11 rounded-md border border-input bg-card px-3 text-sm">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>
        </section>

        <p className="mt-6 text-sm text-muted-foreground" role="status" aria-live="polite">
          {results.length} {results.length === 1 ? "product" : "products"} found
        </p>

        <ul id="products" className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((p) => (
            <li key={p.id} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card">
              <div className="aspect-square overflow-hidden bg-muted">
                <img src={p.image} alt={p.alt} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{p.category}</p>
                <h2 className="mt-1 font-display text-lg font-medium">{p.name}</h2>
                <p className="mt-1 text-lg font-semibold">{fmt(p.price)}</p>
                <Button className="mt-4 h-11" onClick={() => change(p, 1)} aria-label={`Add ${p.name} to cart`}>
                  Add to cart
                </Button>
              </div>
            </li>
          ))}
        </ul>
        {results.length === 0 && <p className="mt-10 text-center text-muted-foreground">No products match. Try a different search or filter.</p>}
      </main>
    </div>
  );
}
