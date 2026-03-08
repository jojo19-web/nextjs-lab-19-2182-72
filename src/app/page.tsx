import Image from "next/image";

import Hello from "./components/Hello";
import UserCard from "./components/UserCard";
import Counter from "./components/Counter";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center gap-8 p-8 bg-gradient-to-b from-purple-900 via-purple-800 to-black overflow-hidden">
      {/* JoJo Star Pattern Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="flex flex-wrap gap-4 p-8">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="text-4xl text-yellow-400">★</span>
          ))}
        </div>
      </div>

      {/* Golden Border Accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400"></div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400"></div>

      <div className="relative z-10">
        <Hello />

        <section className="w-full max-w-md bg-black/50 backdrop-blur-sm p-6 rounded-lg border-4 border-yellow-400 shadow-2xl">
          <h2 className="text-3xl font-black mb-6 text-yellow-400 text-center uppercase tracking-wider">⟪ Users ⟫</h2>
          <UserCard name="Kujo" role="Administrator" fullName="Kujo Jotaro" avatarUrl="/asset/img/kujo.jpg" />
          <UserCard name="Dio" role="Editor" fullName="Dio Brando" avatarUrl="/asset/img/dio.jpg" />
        </section>

        <section className="w-full max-w-md bg-black/50 backdrop-blur-sm p-6 rounded-lg border-4 border-yellow-400 shadow-2xl mt-8">
          <h2 className="text-3xl font-black mb-4 text-yellow-400 text-center uppercase tracking-wider">⚡ Counter ⚡</h2>
          <Counter />
        </section>
      </div>
    </div>
  );
}
