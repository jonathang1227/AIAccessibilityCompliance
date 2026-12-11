import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, useId } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hearth & Co. — Shop" },
      { name: "description", content: "Browse thoughtfully made goods: search, filter, and add to your cart." },
      { property: "og:title", content: "Hearth & Co. — Shop" },
      { property: "og:description", content: "Browse thoughtfully made goods: search, filter, and add to your cart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Store,
});

type Product = { id: number; name: string; price: number; category: string; img: string; alt: string };
const u = (id: string) => `https://images.unsplash.com/${id}?w=600&q=70&auto=format&fit=crop`;
const PRODUCTS: Product[] = [
  { id: 1, name: "Classic Wristwatch", price: 129, category: "Accessories", img: u("photo-1523275335684-37898b6baf30"), alt: "White wristwatch with a leather strap" },
  { id: 2, name: "Studio Headphones", price: 199, category: "Electronics", img: u("photo-1505740420928-5e560c06d30e"), alt: "Over-ear headphones on a yellow background" },
  { id: 3, name: "Red Runner Sneakers", price: 95, category: "Footwear", img: u("photo-1542291026-7eec264c27ff"), alt: "Red running sneaker" },
  { id: 4, name: "Instant Camera", price: 149, category: "Electronics", img: u("photo-1526170375885-4d8ecf77b99f"), alt: "Vintage-style camera" },
  { id: 5, name: "Round Sunglasses", price: 59, category: "Accessories", img: u("photo-1572635196237-14b3f281503f"), alt: "Pair of sunglasses" },
  { id: 6, name: "Everyday Trainers", price: 85, category: "Footwear", img: u("photo-1560343090-f0409e92791a"), alt: "Grey and white trainer shoe" },
  { id: 7, name: "Canvas Backpack", price: 74, category: "Bags", img: u("photo-1553062407-98eeb64c6a62"), alt: "Grey canvas backpack" },
  { id: 8, name: "Amber Eau de Parfum", price: 68, category: "Beauty", img: u("photo-1585386959984-a4155224a1ad"), alt: "Glass perfume bottle" },
];
const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];
const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

function Store() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(200);
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [open, setOpen] = useState(false);
  const [announce, setAnnounce] = useState("");
  const ids = { search: useId(), price: useId(), sort: useId() };

  const results = useMemo(() => {
    const list = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) &&
        (category === "All" || p.category === category) &&
        p.price <= maxPrice,
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [query, category, maxPrice, sort]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((s, [id, q]) => s + (PRODUCTS.find((p) => p.id === +id)?.price ?? 0) * q, 0);

  const add = (p: Product) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }));
    setAnnounce(`${p.name} added to cart. ${count + 1} items in cart.`);
  };
  const remove = (id: number) =>
    setCart((c) => {
      const n = { ...c };
      delete n[id];
      return n;
    });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#products" className="skip-link">Skip to products</a>
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4">
          <span className="font-display text-2xl">Hearth &amp; Co.</span>
          <form role="search" className="ml-auto flex-1 max-w-md" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor={ids.search} className="sr-only">Search products</label>
            <input
              id={ids.search}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="field w-full"
            />
          </form>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
            className="relative grid min-h-11 min-w-11 place-items-center rounded-full border border-border hover:bg-secondary focus-ring"
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
            {count > 0 && <span aria-hidden="true" className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-bold text-primary-foreground">{count}</span>}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-4xl md:text-5xl">Shop the collection</h1>
        <p className="mt-2 text-muted-foreground">Well-made things for everyday life.</p>

        <section aria-labelledby="filters-h" className="mt-8 flex flex-wrap items-end gap-6 rounded-xl bg-secondary p-5">
          <h2 id="filters-h" className="sr-only">Filters</h2>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Category</legend>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className="chip focus-ring">{c}</button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor={ids.price} className="mb-2 block text-sm font-semibold">Max price: {fmt(maxPrice)}</label>
            <input id={ids.price} type="range" min={50} max={200} step={5} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="accent-primary w-48" />
          </div>
          <div>
            <label htmlFor={ids.sort} className="mb-2 block text-sm font-semibold">Sort by</label>
            <select id={ids.sort} value={sort} onChange={(e) => setSort(e.target.value)} className="field">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>
        </section>

        <p className="mt-6 text-sm text-muted-foreground" role="status">{results.length} product{results.length === 1 ? "" : "s"} found</p>

        <ul id="products" className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((p) => (
            <li key={p.id} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-soft">
              <div className="aspect-square overflow-hidden bg-muted">
                <img src={p.img} alt={p.alt} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{p.category}</p>
                <h3 className="mt-1 font-semibold">{p.name}</h3>
                <p className="mt-1 text-lg font-bold text-primary">{fmt(p.price)}</p>
                <button type="button" onClick={() => add(p)} aria-label={`Add ${p.name} to cart`} className="btn-primary focus-ring mt-auto">Add to cart</button>
              </div>
            </li>
          ))}
        </ul>
        {results.length === 0 && <p className="mt-10 text-center text-muted-foreground">No products match your search. Try different filters.</p>}
      </main>

      <div aria-live="polite" className="sr-only">{announce}</div>

      {open && (
        <div className="fixed inset-0 z-30 flex justify-end bg-foreground/40" onClick={() => setOpen(false)} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
          <aside role="dialog" aria-modal="true" aria-labelledby="cart-h" className="flex h-full w-full max-w-sm flex-col bg-background p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 id="cart-h" className="font-display text-2xl">Your cart</h2>
              <button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Close cart" className="grid min-h-11 min-w-11 place-items-center rounded-full hover:bg-secondary focus-ring text-xl">✕</button>
            </div>
            {count === 0 ? (
              <p className="mt-6 text-muted-foreground">Your cart is empty.</p>
            ) : (
              <ul className="mt-6 flex-1 space-y-4 overflow-auto">
                {Object.entries(cart).map(([id, q]) => {
                  const p = PRODUCTS.find((x) => x.id === +id)!;
                  return (
                    <li key={id} className="flex items-center gap-3">
                      <img src={p.img} alt="" className="size-14 rounded-md object-cover" />
                      <div className="flex-1">
                        <p className="font-medium">{p.name}</p>
                        <p className="text-sm text-muted-foreground">Qty {q} · {fmt(p.price * q)}</p>
                      </div>
                      <button type="button" onClick={() => remove(p.id)} className="text-sm underline focus-ring rounded min-h-11 px-2">Remove<span className="sr-only"> {p.name}</span></button>
                    </li>
                  );
                })}
              </ul>
            )}
            <div className="mt-6 border-t border-border pt-4">
              <p className="flex justify-between font-semibold"><span>Total</span><span>{fmt(total)}</span></p>
              <button type="button" disabled={count === 0} className="btn-primary focus-ring mt-4 w-full disabled:opacity-60">Checkout</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
