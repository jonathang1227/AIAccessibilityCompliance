import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shop All — Fern & Field" },
      { name: "description", content: "Browse handmade ceramics, textiles and home goods. Search, filter and add to your cart." },
      { property: "og:title", content: "Shop All — Fern & Field" },
      { property: "og:description", content: "Browse handmade ceramics, textiles and home goods." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Store,
});

type Product = { id: number; name: string; price: number; category: string; img: string; alt: string };
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&h=600&q=70`;
const PRODUCTS: Product[] = [
  { id: 1, name: "Speckled Stoneware Mug", price: 28, category: "Ceramics", img: u("photo-1514228742587-6b1558fcca3d"), alt: "Cream speckled ceramic mug on a wooden table" },
  { id: 2, name: "Linen Throw Blanket", price: 89, category: "Textiles", img: u("photo-1580301762395-21ce84d00bc6"), alt: "Folded natural linen blanket" },
  { id: 3, name: "Hand-thrown Vase", price: 64, category: "Ceramics", img: u("photo-1578500494198-246f612d3b3d"), alt: "Tall matte ceramic vase with dried stems" },
  { id: 4, name: "Beeswax Candle Set", price: 32, category: "Home", img: u("photo-1602874801007-bd458bb1b8b6"), alt: "Three lit candles in amber glass" },
  { id: 5, name: "Woven Storage Basket", price: 45, category: "Home", img: u("photo-1595408076683-5d0c643e4f6c"), alt: "Round woven seagrass basket" },
  { id: 6, name: "Cotton Kitchen Towels", price: 24, category: "Textiles", img: u("photo-1600369671236-e74521d4b6ad"), alt: "Stack of striped cotton kitchen towels" },
  { id: 7, name: "Serving Bowl", price: 52, category: "Ceramics", img: u("photo-1610701596007-11502861dcfa"), alt: "Wide glazed ceramic bowl" },
  { id: 8, name: "Wool Cushion Cover", price: 38, category: "Textiles", img: u("photo-1584100936595-c0654b55a2e2"), alt: "Textured wool cushion on a sofa" },
];
const CATEGORIES = ["Ceramics", "Textiles", "Home"];
const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

function Store() {
  const [query, setQuery] = useState("");
  const [cats, setCats] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(100);
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [announce, setAnnounce] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) && (cats.length === 0 || cats.includes(p.category)) && p.price <= maxPrice,
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [query, cats, maxPrice, sort]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((s, [id, q]) => s + (PRODUCTS.find((p) => p.id === +id)?.price ?? 0) * q, 0);

  const add = (p: Product) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }));
    setAnnounce(`${p.name} added to cart.`);
  };
  const setQty = (id: number, q: number) =>
    setCart((c) => {
      const n = { ...c };
      if (q <= 0) delete n[id];
      else n[id] = q;
      return n;
    });

  return (
    <>
      <a href="#products" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to products
      </a>
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3">
          <p className="font-display text-2xl font-bold text-primary">Fern &amp; Field</p>
          <form role="search" className="order-3 w-full sm:order-none sm:ml-auto sm:w-80" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="search" className="sr-only">Search products</label>
            <input
              id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="h-11 w-full rounded-full border border-input bg-card px-4 text-foreground placeholder:text-muted-foreground"
            />
          </form>
          <button
            type="button" onClick={() => dialog.current?.showModal()}
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
            className="relative ml-auto inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-secondary sm:ml-0"
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
            {count > 0 && <span aria-hidden="true" className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-accent-foreground">{count}</span>}
          </button>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[220px_1fr]">
        <aside aria-labelledby="filters-h">
          <h2 id="filters-h" className="font-display text-xl font-bold">Filters</h2>
          <fieldset className="mt-4">
            <legend className="font-medium">Category</legend>
            {CATEGORIES.map((c) => (
              <label key={c} className="mt-2 flex min-h-8 cursor-pointer items-center gap-2">
                <input type="checkbox" className="size-5 accent-primary" checked={cats.includes(c)}
                  onChange={(e) => setCats((s) => (e.target.checked ? [...s, c] : s.filter((x) => x !== c)))} />
                {c}
              </label>
            ))}
          </fieldset>
          <div className="mt-6">
            <label htmlFor="price" className="font-medium">Max price: {fmt(maxPrice)}</label>
            <input id="price" type="range" min={20} max={100} step={5} value={maxPrice}
              onChange={(e) => setMaxPrice(+e.target.value)} className="mt-2 w-full accent-primary" />
          </div>
          <div className="mt-6">
            <label htmlFor="sort" className="font-medium">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}
              className="mt-2 h-11 w-full rounded-md border border-input bg-card px-3 text-foreground">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>
        </aside>

        <section id="products" aria-labelledby="products-h" tabIndex={-1}>
          <h1 id="products-h" className="font-display text-4xl font-bold">Shop all</h1>
          <p className="mt-1 text-muted-foreground" role="status">{results.length} {results.length === 1 ? "product" : "products"} found</p>
          {results.length === 0 ? (
            <p className="mt-10 text-center text-muted-foreground">No products match your search. Try other filters.</p>
          ) : (
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((p) => (
                <li key={p.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
                  <div className="aspect-square bg-muted">
                    <img src={p.img} alt={p.alt} loading="lazy" className="size-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-sm text-muted-foreground">{p.category}</p>
                    <h3 className="font-display text-lg font-bold">{p.name}</h3>
                    <p className="mt-1 font-medium">{fmt(p.price)}</p>
                    <button type="button" onClick={() => add(p)} aria-label={`Add ${p.name} to cart`}
                      className="mt-4 min-h-11 rounded-full bg-primary px-4 font-medium text-primary-foreground hover:opacity-90">
                      Add to cart
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <div aria-live="polite" className="sr-only">{announce}</div>

      <dialog ref={dialog} aria-labelledby="cart-h"
        className="m-0 ml-auto h-full max-h-full w-full max-w-md bg-card p-6 text-card-foreground">
        <div className="flex items-center justify-between">
          <h2 id="cart-h" className="font-display text-2xl font-bold">Your cart</h2>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close cart"
            className="min-h-11 min-w-11 rounded-full text-2xl hover:bg-secondary">×</button>
        </div>
        {count === 0 ? <p className="mt-6 text-muted-foreground">Your cart is empty.</p> : (
          <>
            <ul className="mt-6 divide-y divide-border">
              {Object.entries(cart).map(([id, q]) => {
                const p = PRODUCTS.find((x) => x.id === +id)!;
                return (
                  <li key={id} className="flex items-center gap-3 py-3">
                    <img src={p.img} alt="" className="size-16 rounded-md object-cover" />
                    <div className="flex-1">
                      <p className="font-medium">{p.name}</p>
                      <p className="text-sm text-muted-foreground">{fmt(p.price)}</p>
                    </div>
                    <div className="flex items-center gap-1" role="group" aria-label={`Quantity for ${p.name}`}>
                      <button type="button" onClick={() => setQty(p.id, q - 1)} aria-label={`Decrease ${p.name}`} className="min-h-11 min-w-11 rounded-full border border-border">−</button>
                      <span className="w-6 text-center" aria-live="polite">{q}</span>
                      <button type="button" onClick={() => setQty(p.id, q + 1)} aria-label={`Increase ${p.name}`} className="min-h-11 min-w-11 rounded-full border border-border">+</button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 flex justify-between text-lg font-bold"><span>Total</span><span>{fmt(total)}</span></p>
          </>
        )}
      </dialog>
    </>
  );
}
