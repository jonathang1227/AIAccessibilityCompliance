import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Minus, Plus, Search, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import mug from "@/assets/mug.jpg";
import tote from "@/assets/tote.jpg";
import pillow from "@/assets/pillow.jpg";
import candle from "@/assets/candle.jpg";
import notebook from "@/assets/notebook.jpg";
import beanie from "@/assets/beanie.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shop all — Hearth & Field" },
      { name: "description", content: "Browse handmade mugs, candles, textiles and more." },
      { property: "og:title", content: "Shop all — Hearth & Field" },
      { property: "og:description", content: "Browse handmade mugs, candles, textiles and more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Store,
});

type Product = { id: string; name: string; price: number; category: string; image: string; alt: string };

const PRODUCTS: Product[] = [
  { id: "mug", name: "Speckled Stoneware Mug", price: 28, category: "Kitchen", image: mug, alt: "Cream speckled ceramic mug with a handle" },
  { id: "tote", name: "Everyday Canvas Tote", price: 34, category: "Accessories", image: tote, alt: "Natural canvas tote bag with long handles" },
  { id: "pillow", name: "Terracotta Linen Pillow", price: 56, category: "Home", image: pillow, alt: "Square terracotta-colored linen throw pillow" },
  { id: "candle", name: "Oakmoss & Amber Candle", price: 32, category: "Home", image: candle, alt: "Soy candle in an amber glass jar with a cream label" },
  { id: "notebook", name: "Leather Wrap Journal", price: 45, category: "Accessories", image: notebook, alt: "Brown leather journal tied with a leather strap" },
  { id: "beanie", name: "Olive Wool Beanie", price: 38, category: "Accessories", image: beanie, alt: "Olive green ribbed knit beanie with a folded cuff" },
];
const CATEGORIES = ["All", "Home", "Kitchen", "Accessories"];
const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

function Store() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("any");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [announce, setAnnounce] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (maxPrice === "any" || p.price <= Number(maxPrice)) &&
        (!q || p.name.toLowerCase().includes(q)),
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [query, category, maxPrice, sort]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = PRODUCTS.reduce((s, p) => s + (cart[p.id] ?? 0) * p.price, 0);

  const change = (p: Product, delta: number) => {
    setCart((c) => {
      const next = Math.max(0, (c[p.id] ?? 0) + delta);
      const copy = { ...c };
      if (next === 0) delete copy[p.id];
      else copy[p.id] = next;
      return copy;
    });
    setAnnounce(delta > 0 ? `${p.name} added to cart.` : `${p.name} quantity updated.`);
  };
  const remove = (p: Product) => {
    setCart((c) => {
      const copy = { ...c };
      delete copy[p.id];
      return copy;
    });
    setAnnounce(`${p.name} removed from cart.`);
  };

  const selectCls =
    "h-11 w-full rounded-md border border-input bg-card px-3 text-foreground";

  return (
    <>
      <a href="#products" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to products
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <a href="/" className="font-display text-2xl font-semibold text-foreground">
            Hearth &amp; Field
          </a>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="relative h-11 gap-2" aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}>
                <ShoppingBag aria-hidden="true" />
                <span className="hidden sm:inline">Cart</span>
                <span aria-hidden="true" className="flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
                  {count}
                </span>
              </Button>
            </SheetTrigger>
            <SheetContent className="flex w-full flex-col sm:max-w-md">
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">Your cart</SheetTitle>
                <SheetDescription>{count === 0 ? "Your cart is empty." : `${count} ${count === 1 ? "item" : "items"} in your cart.`}</SheetDescription>
              </SheetHeader>
              <ul className="flex-1 space-y-4 overflow-y-auto px-4">
                {PRODUCTS.filter((p) => cart[p.id]).map((p) => (
                  <li key={p.id} className="flex gap-3">
                    <img src={p.image} alt="" width={72} height={72} className="size-18 rounded-md object-cover" />
                    <div className="flex-1">
                      <p className="font-medium">{p.name}</p>
                      <p className="text-sm text-muted-foreground">{fmt(p.price)}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Button size="icon" variant="outline" className="size-11" aria-label={`Decrease quantity of ${p.name}`} onClick={() => change(p, -1)}>
                          <Minus aria-hidden="true" />
                        </Button>
                        <span aria-label={`Quantity ${cart[p.id]}`} className="w-6 text-center">{cart[p.id]}</span>
                        <Button size="icon" variant="outline" className="size-11" aria-label={`Increase quantity of ${p.name}`} onClick={() => change(p, 1)}>
                          <Plus aria-hidden="true" />
                        </Button>
                        <Button size="icon" variant="ghost" className="ml-auto size-11" aria-label={`Remove ${p.name} from cart`} onClick={() => remove(p)}>
                          <Trash2 aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-border p-4">
                <p className="flex justify-between text-lg font-semibold">
                  <span>Subtotal</span>
                  <span>{fmt(total)}</span>
                </p>
                <Button className="mt-4 h-12 w-full" disabled={count === 0}>Checkout</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-4xl font-semibold md:text-5xl">Shop all</h1>
        <p className="mt-2 text-muted-foreground">Handmade goods for slow living.</p>

        <form role="search" aria-label="Products" onSubmit={(e) => e.preventDefault()} className="mt-8 grid gap-4 rounded-xl border border-border bg-card p-4 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <label htmlFor="search" className="mb-1 block text-sm font-medium">Search</label>
            <div className="relative">
              <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “mug”" className={`${selectCls} pl-9 placeholder:text-muted-foreground`} />
            </div>
          </div>
          <div>
            <label htmlFor="category" className="mb-1 block text-sm font-medium">Category</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} className={selectCls}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="price" className="mb-1 block text-sm font-medium">Max price</label>
            <select id="price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className={selectCls}>
              <option value="any">Any price</option>
              <option value="30">Under $30</option>
              <option value="40">Under $40</option>
              <option value="50">Under $50</option>
            </select>
          </div>
          <div>
            <label htmlFor="sort" className="mb-1 block text-sm font-medium">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className={selectCls}>
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>
        </form>

        <p role="status" className="mt-6 text-sm text-muted-foreground">
          {results.length} {results.length === 1 ? "product" : "products"} found
        </p>
        <div className="sr-only" aria-live="polite">{announce}</div>

        <section id="products" aria-label="Products" tabIndex={-1} className="mt-4">
          {results.length === 0 ? (
            <p className="py-16 text-center text-muted-foreground">No products match your search. Try different filters.</p>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((p) => (
                <li key={p.id} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card">
                  <div className="aspect-square overflow-hidden bg-muted">
                    <img src={p.image} alt={p.alt} loading="lazy" width={816} height={816} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{p.category}</p>
                    <h2 className="mt-1 text-xl font-medium">{p.name}</h2>
                    <p className="mt-1 text-lg font-semibold text-primary">{fmt(p.price)}</p>
                    <Button className="mt-4 h-11 w-full" onClick={() => change(p, 1)} aria-label={`Add ${p.name} to cart`}>
                      <Plus aria-hidden="true" /> Add to cart
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
