'use client';

import { useCart } from "@/lib/cart-context";
import Image from "next/image";

const products = [
  { id: 1, name: "⭐ Star Platinum ⭐", price: 999, image: "/asset/img/starplat.jpg" },
  { id: 2, name: "🌍 The World 🌍", price: 899, image: "/asset/img/theworld.jpg" },
  { id: 3, name: "✨ Golden Experience ✨", price: 799, image: "/asset/img/golden.jpg" },
];

export default function ShopPage() {
  const { addItem } = useCart();

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-5xl font-black mb-12 text-yellow-400 text-center uppercase tracking-wider">⭐ JOJO TECH SHOP ⭐</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="p-6 bg-gradient-to-br from-purple-900 to-black rounded-lg border-4 border-yellow-400 shadow-lg shadow-yellow-400/50 hover:shadow-yellow-400/80 transition-all transform hover:scale-105">
            <div className="mb-6 border-4 border-yellow-300 rounded-lg overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                width={300}
                height={200}
                className="w-full h-48 object-cover"
              />
            </div>
            <h2 className="text-2xl font-black mb-3 text-yellow-400 uppercase tracking-wide">{product.name}</h2>
            <p className="text-3xl font-black mb-6 text-yellow-300">💰 ${product.price}</p>
            <button
              onClick={() => addItem(product)}
              className="w-full px-4 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-black rounded-lg hover:from-yellow-300 hover:to-yellow-400 border-2 border-yellow-600 transform hover:scale-110 transition-all uppercase tracking-wide"
            >
              ⚡ Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}