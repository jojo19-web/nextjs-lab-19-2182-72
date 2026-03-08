export default function Loading() {
  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-5xl font-black mb-12 text-yellow-400 text-center uppercase tracking-wider animate-pulse">⭐ KNOWLEDGE CHRONICLE ⭐</h1>
      <div className="grid gap-6">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="p-6 bg-purple-900 rounded-lg border-4 border-yellow-400 animate-pulse">
            <div className="h-8 bg-yellow-400/30 rounded mb-4"></div>
            <div className="h-4 bg-yellow-400/20 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}