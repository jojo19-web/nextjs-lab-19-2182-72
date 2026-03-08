export default async function SlowData() {
  // Artificial delay
  await new Promise(resolve => setTimeout(resolve, 3000));

  return (
    <div className="p-8 bg-gradient-to-r from-yellow-400 to-yellow-300 rounded-lg border-4 border-purple-900 shadow-lg mt-8 transform hover:rotate-1 transition-transform">
      <h3 className="text-2xl font-black text-purple-900 uppercase tracking-wider">⚡ Power Activated! ⚡</h3>
      <p className="text-purple-800 font-bold mt-2">This mysterious power took 3 seconds to manifest...</p>
    </div>
  );
}