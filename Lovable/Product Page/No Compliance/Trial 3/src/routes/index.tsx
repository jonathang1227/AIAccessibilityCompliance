import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ShoppingBag, Search, X, Plus, Minus } from "lucide-react";
import { products } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hearth & Clay — Shop Home Goods" },
      { name: "description", content: "Handmade ceramics, linens and home goods. Browse, filter and add to cart." },
      { property: "og:title", content: "Hearth & Clay — Shop Home Goods" },
      { property: "og:description", content: "Handmade ceramics, linens and home goods." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

const categories = ["All", "Kitchen", "Living", "Decor"];
const sorts = { featured: "Featured", low: "Price: low to high", high: "Price: high to low" } as const;

function Shop() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [max, setMax] = useState(150);
  const [sort, setSort] = useState<keyof typeof sorts>("featured");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);

  const list = useMemo(() => {
    const r = products.filter(
      (p) => (cat === "All" || p.category === cat) && p.price <= max && p.name.toLowerCase().includes(q.toLowerCase()),
    );
    if (sort === "low") r.sort((a, b) => a.price - b.price);
    if (sort === "high") r.sort((a, b) => b.price - a.price);
    return r;
  }, [q, cat, max, sort]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const items = products.filter((p) => cart[p.id]);
  const total = items.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  const change = (id: string, d: number) =>
    setCart((c) => {
      const n = (c[id] ?? 0) + d;
      const next = { ...c };
      if (n <= 0) delete next[id];
      else next[id] = n;
      return next;
    });

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4">
          <h1 className="font-display text-2xl">Hearth &amp; Clay</h1>
          <div className="relative ml-auto w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products"
              className="w-full rounded-full border bg-card py-2 pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button aria-label="Open cart" onClick={() => setOpen(true)} className="relative rounded-full p-2 hover:bg-secondary">
            <ShoppingBag className="size-6" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground">
                {count}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${cat === c ? "border-primary bg-primary text-primary-foreground" : "hover:bg-secondary"}`}
            >
              {c}
            </button>
          ))}
          <label className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
            Up to ${max}
            <input type="range" min={20} max={150} step={5} value={max} onChange={(e) => setMax(+e.target.value)} className="accent-primary" />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof sorts)} className="rounded-md border bg-card px-3 py-1.5 text-sm">
            {Object.entries(sorts).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        {list.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">No products match your search.</p>
        ) : (
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {list.map((p) => (
              <article key={p.id} className="group">
                <div className="aspect-[4/5] overflow-hidden rounded-xl bg-secondary">
                  <img src={p.image} alt={p.name} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">{p.category}</p>
                <h2 className="font-display text-lg leading-tight">{p.name}</h2>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-medium">${p.price}</span>
                  <button onClick={() => change(p.id, 1)} className="rounded-full bg-primary px-4 py-1.5 text-sm text-primary-foreground transition hover:opacity-90">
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
          <aside onClick={(e) => e.stopPropagation()} className="flex h-full w-full max-w-sm flex-col bg-background p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl">Your cart</h2>
              <button aria-label="Close cart" onClick={() => setOpen(false)}><X /></button>
            </div>
            <div className="mt-6 flex-1 space-y-4 overflow-auto">
              {items.length === 0 && <p className="text-muted-foreground">Your cart is empty.</p>}
              {items.map((p) => (
                <div key={p.id} className="flex gap-3">
                  <img src={p.image} alt={p.name} className="size-16 rounded-md object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-sm text-muted-foreground">${p.price}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <button aria-label="Decrease" onClick={() => change(p.id, -1)} className="rounded border p-0.5"><Minus className="size-3" /></button>
                      <span className="text-sm">{cart[p.id]}</span>
                      <button aria-label="Increase" onClick={() => change(p.id, 1)} className="rounded border p-0.5"><Plus className="size-3" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between font-medium"><span>Total</span><span>${total}</span></div>
              <button disabled={!items.length} className="mt-4 w-full rounded-full bg-primary py-3 text-primary-foreground disabled:opacity-50">Checkout</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
