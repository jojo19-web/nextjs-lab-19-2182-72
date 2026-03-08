'use client';

import { useCart } from "@/lib/cart-context";

export default function Header() {
  const { items, total } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-gradient-to-r from-purple-900 to-black border-b-4 border-yellow-400 shadow-lg shadow-yellow-400/50 p-4 sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex justify-between items-center">
        <span className="font-black text-2xl text-yellow-400 uppercase tracking-widest">⭐ JoJo Tech Shop ⭐</span>
        <div className="flex items-center space-x-6">
          <div className="text-sm font-bold text-yellow-300 bg-purple-800 px-3 py-1 rounded border-2 border-yellow-400">
            🛒 {itemCount} | ${total.toFixed(2)}
          </div>
          <div className="space-x-5 flex text-yellow-300 font-black uppercase tracking-wide">
            <a href="/" className="hover:text-yellow-400 hover:scale-110 transition-all">
              ⌂ HOME
            </a>
            <a href="/posts" className="hover:text-yellow-400 hover:scale-110 transition-all">
              📖 POSTS
            </a>
            <a href="/shop" className="hover:text-yellow-400 hover:scale-110 transition-all">
              🛍️ SHOP
            </a>
            <a href="/contact" className="hover:text-yellow-400 hover:scale-110 transition-all">
              ✉️ CONTACT
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}