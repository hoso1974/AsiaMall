export default function WhyChoose() {
  const features = [
    {
      icon: "🚚",
      title: "Fast Shipping",
      description: "Direct shipping from Asia to your doorstep.",
    },
    {
      icon: "🔒",
      title: "Secure Payments",
      description: "Safe and protected checkout experience.",
    },
    {
      icon: "🌏",
      title: "Multiple Marketplaces",
      description: "Shop from China, Japan and Korea in one place.",
    },
    {
      icon: "💬",
      title: "24/7 Support",
      description: "Friendly customer support whenever you need us.",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center">
          Why Choose AsiaMall?
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-12">
          Everything you need to shop across Asia with confidence.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border bg-white p-8 text-center shadow hover:shadow-xl transition-all duration-300"
            >
              <div className="text-5xl">
                {feature.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}