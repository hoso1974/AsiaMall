const marketplaces = [
  {
    name: "🛒 Taobao",
    country: "China 🇨🇳",
    products: "1 Billion+ Products",
    description: "China's largest shopping marketplace",
  },
  {
    name: "🏭 1688",
    country: "China 🇨🇳",
    products: "50 Million+ Products",
    description: "Wholesale marketplace for businesses",
  },
  {
    name: "🏬 Tmall",
    country: "China 🇨🇳",
    products: "100 Million+ Products",
    description: "Official brand flagship stores",
  },
  {
    name: "⚡ JD.com",
    country: "China 🇨🇳",
    products: "500 Million+ Products",
    description: "Fast delivery and authentic products",
  },
  {
    name: "🎌 Rakuten",
    country: "Japan 🇯🇵",
    products: "250 Million+ Products",
    description: "Japan's biggest online mall",
  },
  {
    name: "🚀 Coupang",
    country: "Korea 🇰🇷",
    products: "200 Million+ Products",
    description: "Korea's Rocket Delivery marketplace",
  },
];

export default function MarketplaceGrid() {
  return (
    <section className="max-w-7xl mx-auto py-16 px-8">
      <h2 className="text-4xl font-bold">
  Shop From Asia&apos;s Biggest Marketplaces
</h2>

<p className="text-gray-500 mt-3 mb-10">
  Discover millions of products from trusted marketplaces across Asia.
</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {marketplaces.map((market) => (
          <div
  key={market.name}
  className="rounded-2xl border bg-white shadow-lg hover:shadow-2xl hover:-translate-y-3 hover:scale-105 transition-all duration-300 p-8 cursor-pointer flex flex-col"
>
           <h3 className="text-2xl font-bold">
  {market.name}
</h3>
           <span className="inline-block mt-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
  Trusted Marketplace
</span>

            <p className="mt-2 text-gray-600">
              {market.country}
            </p>

            <p className="mt-2 text-blue-600 font-semibold">
              {market.products}
            </p>

            <p className="mt-3 text-gray-500 flex-grow">
  {market.description}
</p>

            <button className="mt-6 bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-300 text-white px-6 py-3 rounded-lg font-semibold">
              Browse Products →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}