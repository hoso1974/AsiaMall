export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        <h1 className="text-3xl font-extrabold tracking-tight">🌏 AsiaMall SG</h1>

        <div className="relative flex-1 max-w-lg mx-8">
  <input
    type="text"
    placeholder="Search products..."
    className="w-full rounded-full py-2 pl-10 pr-4 text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
  />

  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
    🔍
  </span>
</div>

        <div className="flex items-center gap-6">
  <button className="hover:text-blue-200 transition">
    Login
  </button>

  <button className="hover:text-blue-200 transition">
    🛒 Cart
  </button>
</div>
      </div>
    </nav>
  );
}