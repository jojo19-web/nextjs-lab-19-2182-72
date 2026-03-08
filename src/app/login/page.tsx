export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-purple-900 via-black to-black">
      <div className="p-12 bg-gradient-to-br from-purple-900 to-black rounded-lg border-4 border-yellow-400 shadow-2xl shadow-yellow-400/50">
        <h1 className="text-4xl font-black mb-6 text-yellow-400 text-center uppercase tracking-widest">⚡ LOGIN ⚡</h1>
        <p className="text-yellow-100 text-center font-bold leading-relaxed max-w-sm">
          This is a placeholder login page. In a real application, you would implement authentication here.
        </p>
      </div>
    </div>
  );
}