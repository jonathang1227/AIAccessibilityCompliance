import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shop Handmade Home Goods — Hearth & Field" },
      { name: "description", content: "Browse ceramics, textiles and kitchen goods. Search, filter and add to cart." },
      { property: "og:title", content: "Shop Handmade Home Goods — Hearth & Field" },
      { property: "og:description", content: "Browse ceramics, textiles and kitchen goods." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

type Product = { id: number; name: string; price: number; category: string; img: string; alt: string };
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`;
const PRODUCTS: Product[] = [
  { id: 1, name: "Speckled Stoneware Mug", price: 24, category: "Ceramics", img: u("photo-1514228742587-6b1558fcca3d"), alt: "Cream speckled ceramic mug on a table" },
  { id: 2, name: "Linen Throw Blanket", price: 89, category: "Textiles", img: u("photo-1580301762395-21ce84d00bc6"), alt: "Folded neutral linen blanket" },
  { id: 3, name: "Olive Wood Spoon Set", price: 32, category: "Kitchen", img: u("photo-1594385208974-2e75f8d7bb48"), alt: "Wooden spoons arranged side by side" },
  { id: 4, name: "Hand-thrown Vase", price: 58, category: "Ceramics", img: u("photo-1578500494198-246f612d3b3d"), alt: "Tall matte ceramic vase with dried stems" },
  { id: 5, name: "Woven Cotton Pillow", price: 45, category: "Textiles", img: u("photo-1584100936595-c0654b55a2e2"), alt: "Textured woven pillow on a sofa" },
  { id: 6, name: "Cast Iron Skillet", price: 64, category: "Kitchen", img: u("photo-1590794056226-79ef3a8147e1"), alt: "Black cast iron skillet on wood" },
  { id: 7, name: "Glazed Serving Bowl", price: 42, category: "Ceramics", img: u("photo-1610701596007-11502861dcfa"), alt: "Glazed ceramic bowls stacked" },
  { id: 8, name: "Beeswax Candle Pair", price: 18, category: "Home", img: u("photo-1602874801007-bd458bb1b8b6"), alt: "Two lit candles in low light" },
];
const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];
const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

function Shop() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [max, setMax] = useState(100);
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [announce, setAnnounce] = useState("");
  const dlg = useRef<HTMLDialogElement>(null);

  const list = useMemo(() => {
    const r = PRODUCTS.filter((p) => (cat === "All" || p.category === cat) && p.price <= max && p.name.toLowerCase().includes(q.toLowerCase()));
    if (sort === "low") r.sort((a, b) => a.price - b.price);
    if (sort === "high") r.sort((a, b) => b.price - a.price);
    return r;
  }, [q, cat, max, sort]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const items = PRODUCTS.filter((p) => cart[p.id]);
  const total = items.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  const change = (p: Product, d: number) => {
    setCart((c) => {
      const n = Math.max(0, (c[p.id] ?? 0) + d);
      const next = { ...c };
      if (n) next[p.id] = n; else delete next[p.id];
      return next;
    });
    setAnnounce(d > 0 ? `${p.name} added to cart.` : `${p.name} removed from cart.`);
  };

  return (
    <div className="min-h-screen font-sans">
      <a href="#products" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground">Skip to products</a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <span className="font-display text-2xl font-bold text-primary">Hearth &amp; Field</span>
          <form role="search" className="ml-auto flex-1 max-w-md" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="search" className="sr-only">Search products</label>
            <input id="search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…"
              className="w-full rounded-full border border-input bg-card px-4 py-2 placeholder:text-muted-foreground" />
          </form>
          <button type="button" onClick={() => dlg.current?.showModal()} aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
            className="relative flex min-h-11 min-w-11 items-center justify-center rounded-full hover:bg-secondary">
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6 5 3H2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>
            {count > 0 && <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 rounded-full bg-accent px-1.5 text-xs font-semibold text-accent-foreground">{count}</span>}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-4xl font-bold md:text-5xl">Goods for slow living</h1>
        <p className="mt-2 text-muted-foreground">Handmade pieces for the kitchen and home.</p>

        <section aria-labelledby="filters-h" className="mt-6 flex flex-wrap items-end gap-6 rounded-xl border border-border bg-card p-4">
          <h2 id="filters-h" className="sr-only">Filters</h2>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Category</legend>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
                  className={`min-h-11 rounded-full border px-4 text-sm font-medium ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-input hover:bg-secondary"}`}>{c}</button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="price" className="mb-2 block text-sm font-semibold">Max price: {money(max)}</label>
            <input id="price" type="range" min={10} max={100} step={5} value={max} onChange={(e) => setMax(+e.target.value)} className="w-48 accent-primary" />
          </div>
          <div>
            <label htmlFor="sort" className="mb-2 block text-sm font-semibold">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="min-h-11 rounded-md border border-input bg-background px-3">
              <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
            </select>
          </div>
        </section>

        <p id="products" className="mt-6 text-sm text-muted-foreground" aria-live="polite">{list.length} product{list.length === 1 ? "" : "s"} found</p>
        <ul className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <li key={p.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
              <div className="aspect-square bg-muted"><img src={p.img} alt={p.alt} loading="lazy" className="size-full object-cover" /></div>
              <div className="flex flex-1 flex-col justify-between p-4"><div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{p.category}</p>
                <h3 className="mt-1 text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-lg font-semibold text-primary">{money(p.price)}</p>
                </div>
                <button type="button" onClick={() => change(p, 1)} aria-label={`Add ${p.name} to cart`}
                  className="mt-4 min-h-11 rounded-full bg-primary px-4 font-semibold text-primary-foreground hover:opacity-90">Add to cart</button>
              </div>
            </li>
          ))}
        </ul>
        {list.length === 0 && <p className="mt-8 text-center text-muted-foreground">No products match. Try a different search or filter.</p>}
      </main>

      <div aria-live="polite" className="sr-only">{announce}</div>

      <dialog ref={dlg} aria-labelledby="cart-h" className="ml-auto mr-0 h-full max-h-none w-full max-w-sm bg-card p-0 text-card-foreground">
        <div className="flex h-full flex-col p-5">
          <div className="flex items-center justify-between">
            <h2 id="cart-h" className="text-2xl font-bold">Your cart</h2>
            <button type="button" onClick={() => dlg.current?.close()} aria-label="Close cart" className="min-h-11 min-w-11 rounded-full text-2xl hover:bg-secondary">×</button>
          </div>
          {items.length === 0 ? <p className="mt-6 text-muted-foreground">Your cart is empty.</p> : (
            <ul className="mt-4 flex-1 space-y-4 overflow-auto">
              {items.map((p) => (
                <li key={p.id} className="flex gap-3">
                  <img src={p.img} alt="" className="size-16 rounded-md object-cover" />
                  <div className="flex-1">
                    <p className="font-medium">{p.name}</p>
                    <p className="text-sm text-muted-foreground">{money(p.price)}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <button type="button" onClick={() => change(p, -1)} aria-label={`Remove one ${p.name}`} className="size-9 rounded-full border border-input">−</button>
                      <span aria-label={`Quantity ${cart[p.id]}`}>{cart[p.id]}</span>
                      <button type="button" onClick={() => change(p, 1)} aria-label={`Add one ${p.name}`} className="size-9 rounded-full border border-input">+</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-auto border-t border-border pt-4">
            <p className="flex justify-between text-lg font-semibold"><span>Total</span><span>{money(total)}</span></p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
