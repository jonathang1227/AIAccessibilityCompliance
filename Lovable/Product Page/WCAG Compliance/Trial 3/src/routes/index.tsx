import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { ShoppingBag, Search, X, Plus, Minus } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shop All Products | Fernhouse Goods" },
      { name: "description", content: "Browse audio, accessories, and home goods. Search, filter, and add to cart." },
      { property: "og:title", content: "Shop All Products | Fernhouse Goods" },
      { property: "og:description", content: "Browse audio, accessories, and home goods." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Store,
});

type Product = { id: string; name: string; price: number; category: string; img: string; alt: string };
const u = (id: string) => `https://images.unsplash.com/${id}?w=600&q=70&auto=format&fit=crop`;
const PRODUCTS: Product[] = [
  { id: "1", name: "Studio Headphones", price: 129, category: "Audio", img: u("photo-1505740420928-5e560c06d30e"), alt: "White over-ear headphones on a yellow background" },
  { id: "2", name: "Classic Wristwatch", price: 189, category: "Accessories", img: u("photo-1523275335684-37898b6baf30"), alt: "Minimal white watch with a black strap" },
  { id: "3", name: "Red Runner Sneakers", price: 95, category: "Footwear", img: u("photo-1542291026-7eec264c27ff"), alt: "Red running shoe on a red background" },
  { id: "4", name: "Instant Camera", price: 79, category: "Electronics", img: u("photo-1526170375885-4d8ecf77b99f"), alt: "Vintage-style camera on a teal background" },
  { id: "5", name: "Tortoise Sunglasses", price: 59, category: "Accessories", img: u("photo-1572635196237-14b3f281503f"), alt: "Pair of sunglasses with tinted lenses" },
  { id: "6", name: "Canvas Backpack", price: 110, category: "Accessories", img: u("photo-1553062407-98eeb64c6a62"), alt: "Grey canvas backpack standing upright" },
  { id: "7", name: "Ceramic Mug Set", price: 34, category: "Home", img: u("photo-1514228742587-6b1558fcca3d"), alt: "Stack of handmade ceramic mugs" },
  { id: "8", name: "Potted Monstera", price: 45, category: "Home", img: u("photo-1485955900006-10f4d324d411"), alt: "Leafy green plant in a white pot" },
];
const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];
const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

function Store() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [max, setMax] = useState("any");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [announce, setAnnounce] = useState("");

  const list = useMemo(() => {
    let r = PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q.toLowerCase()) && (cat === "All" || p.category === cat) && (max === "any" || p.price <= Number(max)),
    );
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [q, cat, max, sort]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((s, [id, n]) => s + (PRODUCTS.find((p) => p.id === id)?.price ?? 0) * n, 0);

  const change = (p: Product, d: number) => {
    setCart((c) => {
      const n = Math.max(0, (c[p.id] ?? 0) + d);
      const next = { ...c };
      if (n === 0) delete next[p.id];
      else next[p.id] = n;
      return next;
    });
    setAnnounce(d > 0 ? `${p.name} added to cart.` : `${p.name} quantity reduced.`);
  };

  return (
    <>
      <a href="#products" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to products
      </a>
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <span className="font-display text-2xl font-bold text-primary">Fernhouse</span>
          <form role="search" className="relative ml-auto flex-1 max-w-md" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="search" className="sr-only">Search products</label>
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <input id="search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products"
              className="h-11 w-full rounded-md border border-input bg-card pl-10 pr-3 text-foreground placeholder:text-muted-foreground" />
          </form>
          <button type="button" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
            className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-md hover:bg-secondary">
            <ShoppingBag aria-hidden className="size-6" />
            {count > 0 && (
              <span aria-hidden className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">{count}</span>
            )}
          </button>
        </div>
      </header>

      <main id="products" className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-4xl font-bold md:text-5xl">Shop all goods</h1>
        <p className="mt-2 text-muted-foreground">Everyday things, made to last.</p>

        <section aria-labelledby="filters-h" className="mt-8 flex flex-wrap items-end gap-4">
          <h2 id="filters-h" className="sr-only">Filters</h2>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Category</legend>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
                  className={`min-h-11 rounded-full border px-4 text-sm font-medium ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-secondary"}`}>
                  {c}
                </button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="max" className="mb-2 block text-sm font-medium">Max price</label>
            <select id="max" value={max} onChange={(e) => setMax(e.target.value)} className="h-11 rounded-md border border-input bg-card px-3">
              <option value="any">Any price</option><option value="50">Under $50</option><option value="100">Under $100</option><option value="150">Under $150</option>
            </select>
          </div>
          <div>
            <label htmlFor="sort" className="mb-2 block text-sm font-medium">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="h-11 rounded-md border border-input bg-card px-3">
              <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
            </select>
          </div>
        </section>

        <p className="mt-6 text-sm text-muted-foreground" role="status">{list.length} product{list.length === 1 ? "" : "s"} found</p>

        {list.length === 0 ? (
          <p className="mt-10 text-center text-lg">No products match. Try a different search or filter.</p>
        ) : (
          <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((p) => (
              <li key={p.id} className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
                <div className="aspect-square bg-muted"><img src={p.img} alt={p.alt} loading="lazy" className="size-full object-cover" /></div>
                <div className="flex flex-1 flex-col gap-1 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{p.category}</p>
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="text-lg font-semibold text-primary">{fmt(p.price)}</p>
                  <button type="button" onClick={() => change(p, 1)} aria-label={`Add ${p.name} to cart`}
                    className="mt-auto min-h-11 rounded-md bg-primary px-4 font-medium text-primary-foreground hover:bg-primary/90">
                    Add to cart
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div aria-live="polite" className="sr-only">{announce}</div>
      </main>

      {open && <Cart cart={cart} total={total} onClose={() => setOpen(false)} change={change} />}
    </>
  );
}

function Cart({ cart, total, onClose, change }: { cart: Record<string, number>; total: number; onClose: () => void; change: (p: Product, d: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>("button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); prev?.focus(); };
  }, [onClose]);
  const items = Object.entries(cart).map(([id, n]) => ({ p: PRODUCTS.find((x) => x.id === id)!, n }));
  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 bg-foreground/40" onClick={onClose} aria-hidden />
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="cart-h" className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-card p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 id="cart-h" className="text-2xl font-bold">Your cart</h2>
          <button type="button" onClick={onClose} aria-label="Close cart" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md hover:bg-secondary"><X aria-hidden /></button>
        </div>
        {items.length === 0 ? <p className="mt-6 text-muted-foreground">Your cart is empty.</p> : (
          <ul className="mt-6 flex-1 space-y-4 overflow-auto">
            {items.map(({ p, n }) => (
              <li key={p.id} className="flex gap-3">
                <img src={p.img} alt="" className="size-16 rounded-md object-cover" />
                <div className="flex-1">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-muted-foreground">{fmt(p.price)}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <button type="button" onClick={() => change(p, -1)} aria-label={`Decrease ${p.name} quantity`} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border"><Minus aria-hidden className="size-4" /></button>
                    <span aria-label={`Quantity ${n}`}>{n}</span>
                    <button type="button" onClick={() => change(p, 1)} aria-label={`Increase ${p.name} quantity`} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border"><Plus aria-hidden className="size-4" /></button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto border-t border-border pt-4">
          <p className="flex justify-between text-lg font-semibold"><span>Total</span><span>{fmt(total)}</span></p>
          <button type="button" disabled={!items.length} className="mt-4 min-h-11 w-full rounded-md bg-accent font-medium text-accent-foreground disabled:opacity-60">Checkout</button>
        </div>
      </div>
    </div>
  );
}
