'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount((c) => c + 1);
  }
  function decrement() {
    setCount((c) => Math.max(0, c - 1));
  }
  function reset() {
    setCount(0);
  }

  return (
    <div className="p-6 bg-gradient-to-b from-purple-900 to-black rounded-lg text-center border-3 border-yellow-400 shadow-lg shadow-yellow-400/50">
      <h2 className="text-5xl font-black mb-6 text-yellow-400">
        {count}
      </h2>
      <div className="flex justify-center gap-3 flex-wrap">
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-black rounded border-2 border-red-400 transform hover:scale-105 transition-all uppercase tracking-wide"
        >
          ◄ Down
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-purple-900 font-black rounded border-2 border-yellow-300 transform hover:scale-105 transition-all uppercase tracking-wide"
        >
          ★ Reset
        </button>
        <button
          onClick={increment}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-black rounded border-2 border-blue-400 transform hover:scale-105 transition-all uppercase tracking-wide"
        >
          ► Up
        </button>
      </div>
    </div>
  );
}
