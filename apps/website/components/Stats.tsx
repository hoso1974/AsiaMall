export default function Stats() {
  const stats = [
    {
      number: "1B+",
      label: "Products",
    },
    {
      number: "6",
      label: "Marketplaces",
    },
    {
      number: "20+",
      label: "Countries",
    },
    {
      number: "24/7",
      label: "Support",
    },
  ];

  return (
    <section className="bg-white py-16 shadow-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 px-8">

        {stats.map((stat) => (
          <div
            key={stat.label}
            className="text-center"
          >
            <h2 className="text-5xl font-extrabold text-blue-600">
              {stat.number}
            </h2>

            <p className="mt-3 text-gray-600 text-lg">
              {stat.label}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}