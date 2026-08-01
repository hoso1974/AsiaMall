export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white p-6 shadow-lg">
        <h1 className="text-4xl font-bold">AsiaMall SG</h1>
        <p className="mt-2 text-lg">
          Your Gateway to Shopping from Asia
        </p>
      </header>

      <section className="max-w-6xl mx-auto p-10">
        <h2 className="text-3xl font-bold mb-4">
          Welcome!
        </h2>

        <p className="text-lg text-gray-700">
          AsiaMall SG is currently under development.
        </p>

        <p className="mt-4 text-gray-700">
          Soon you'll be able to browse products from multiple Asian marketplaces,
          place orders, and enjoy a seamless shopping experience.
        </p>

        <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
          Coming Soon
        </button>
      </section>
    </main>
  );
}