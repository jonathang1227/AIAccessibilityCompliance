export type Product = { id: string; name: string; price: number; category: string; image: string };
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`;
export const products: Product[] = [
  { id: "1", name: "Speckled Stoneware Mug", price: 24, category: "Kitchen", image: u("photo-1514228742587-6b1558fcca3d") },
  { id: "2", name: "Linen Throw Pillow", price: 38, category: "Living", image: u("photo-1584100936595-c0654b55a2e2") },
  { id: "3", name: "Hand-Thrown Vase", price: 56, category: "Decor", image: u("photo-1578500494198-246f612d3b3d") },
  { id: "4", name: "Oak Serving Board", price: 42, category: "Kitchen", image: u("photo-1594226801341-41427b4e5c22") },
  { id: "5", name: "Beeswax Candle Set", price: 28, category: "Decor", image: u("photo-1602874801007-bd458bb1b8b6") },
  { id: "6", name: "Woven Storage Basket", price: 48, category: "Living", image: u("photo-1595408076683-5d0c643e4b0b") },
  { id: "7", name: "Ceramic Pour-Over", price: 34, category: "Kitchen", image: u("photo-1495474472287-4d71bcdd2085") },
  { id: "8", name: "Wool Blanket", price: 120, category: "Living", image: u("photo-1580301762395-21ce84d00bc6") },
];
