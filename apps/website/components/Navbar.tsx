export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold">AsiaMall SG</h1>

        <input
          type="text"
          placeholder="Search products..."
          className="w-1/2 rounded-lg px-4 py-2 text-black"
        />

        <div className="flex gap-6">
          <button>Login</button>
          <button>Cart</button>
        </div>
      </div>
    </nav>
  );
}