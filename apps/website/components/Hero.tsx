export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-indigo-600 text-white rounded-b-3xl">
      <div className="max-w-7xl mx-auto px-8 py-24">

        <h1 className="text-6xl font-extrabold">
          Shop Across Asia
        </h1>

        <p className="mt-6 text-xl max-w-3xl text-blue-100">
          Buy directly from Taobao, 1688, Tmall, JD.com,
          Rakuten Japan, Coupang Korea and many more.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition">
            Start Shopping →
          </button>

          <button className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-700 transition">
            Learn More →
          </button>
        </div>

      </div>
    </section>
  );
}