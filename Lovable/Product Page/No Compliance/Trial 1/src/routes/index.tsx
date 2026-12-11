import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ShoppingBag, Plus, Minus, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shop — Hearth & Field" },
      { name: "description", content: "Browse handmade ceramics, textiles and home goods from Hearth & Field." },
      { property: "og:title", content: "Shop — Hearth & Field" },
      { property: "og:description", content: "Browse handmade ceramics, textiles and home goods." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

type Product = { id: number; name: string; price: number; category: string; img: string };
const u = (id: string) => `https://images.unsplash.com/${id}?w=600&q=70&auto=format&fit=crop`;
const PRODUCTS: Product[] = [
  { id: 1, name: "Stoneware Mug", price: 28, category: "Kitchen", img: u("photo-1514228742587-6b1558fcca3d") },
  { id: 2, name: "Linen Throw", price: 96, category: "Textiles", img: u("photo-1580301762395-21ce84d00bc6") },
  { id: 3, name: "Ceramic Vase", price: 54, category: "Decor", img: u("photo-1578500494198-246f612d3b3d") },
  { id: 4, name: "Beeswax Candle", price: 22, category: "Decor", img: u("photo-1602874801007-bd458bb1b8b6") },
  { id: 5, name: "Walnut Board", price: 68, category: "Kitchen", img: u("photo-1594226801341-41427b4e5c22") },
  { id: 6, name: "Wool Cushion", price: 48, category: "Textiles", img: u("photo-1584100936595-c0654b55a2e2") },
  { id: 7, name: "Glass Carafe", price: 36, category: "Kitchen", img: u("photo-1523362628745-0c100150b504") },
  { id: 8, name: "Woven Basket", price: 42, category: "Decor", img: u("photo-1591871937573-74dbba515c4c") },
];
const CATS = ["All", "Kitchen", "Textiles", "Decor"];
const SORTS = { featured: "Featured", low: "Price: low to high", high: "Price: high to low" } as const;

function Shop() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [max, setMax] = useState(100);
  const [sort, setSort] = useState<keyof typeof SORTS>("featured");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [open, setOpen] = useState(false);

  const list = useMemo(() => {
    const r = PRODUCTS.filter(
      (p) => (cat === "All" || p.category === cat) && p.price <= max && p.name.toLowerCase().includes(q.toLowerCase()),
    );
    if (sort === "low") r.sort((a, b) => a.price - b.price);
    if (sort === "high") r.sort((a, b) => b.price - a.price);
    return r;
  }, [q, cat, max, sort]);

  const add = (id: number, d = 1) =>
    setCart((c) => {
      const n = (c[id] ?? 0) + d;
      const next = { ...c };
      if (n <= 0) delete next[id];
      else next[id] = n;
      return next;
    });
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const items = PRODUCTS.filter((p) => cart[p.id]);
  const total = items.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);

  return (
    <div className="min-h-screen font-sans">
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4">
          <span className="font-display text-2xl font-semibold">Hearth &amp; Field</span>
          <div className="relative ml-auto w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="w-full rounded-full border bg-card py-2 pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button onClick={() => setOpen(true)} aria-label="Open cart" className="relative rounded-full p-2 hover:bg-muted">
            <ShoppingBag className="size-6" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-5xl">The Shop</h1>
        <p className="mt-2 text-muted-foreground">Small-batch goods for slow living.</p>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-y py-4">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${cat === c ? "border-foreground bg-foreground text-background" : "hover:bg-muted"}`}
            >
              {c}
            </button>
          ))}
          <label className="ml-auto flex items-center gap-2 text-sm">
            Up to ${max}
            <input type="range" min={20} max={100} step={5} value={max} onChange={(e) => setMax(+e.target.value)} className="accent-primary" />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof SORTS)} className="rounded-md border bg-card px-3 py-1.5 text-sm" aria-label="Sort">
            {Object.entries(SORTS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        {list.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">No products match your search.</p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {list.map((p) => (
              <article key={p.id} className="group">
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-muted">
                  <img src={p.img} alt={p.name} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">{p.category}</p>
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-lg">{p.name}</h2>
                  <span className="font-medium">${p.price}</span>
                </div>
                <Button className="mt-3 w-full" onClick={() => add(p.id)}>Add to cart</Button>
              </article>
            ))}
          </div>
        )}
      </main>

      {open && (
        <div className="fixed inset-0 z-30 flex justify-end bg-foreground/40" onClick={() => setOpen(false)}>
          <aside className="flex h-full w-full max-w-sm flex-col bg-background p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl">Your cart</h2>
              <button onClick={() => setOpen(false)} aria-label="Close cart"><X /></button>
            </div>
            <div className="mt-6 flex-1 space-y-4 overflow-auto">
              {items.length === 0 && <p className="text-muted-foreground">Your cart is empty.</p>}
              {items.map((p) => (
                <div key={p.id} className="flex gap-3">
                  <img src={p.img} alt="" className="size-16 rounded-sm object-cover" />
                  <div className="flex-1">
                    <p className="font-medium">{p.name}</p>
                    <p className="text-sm text-muted-foreground">${p.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => add(p.id, -1)} aria-label="Decrease"><Minus className="size-4" /></button>
                    <span>{cart[p.id]}</span>
                    <button onClick={() => add(p.id)} aria-label="Increase"><Plus className="size-4" /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between font-medium"><span>Total</span><span>${total}</span></div>
              <Button className="mt-4 w-full" disabled={!items.length}>Checkout</Button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
