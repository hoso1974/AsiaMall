"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";

const products = [
  {
    name: "iPhone 17 Pro Max",
    price: "$1,899",
    image: "📱",
    rating: "★★★★★",
    badge: "Hot 🔥",
  },
  {
    name: "Canon EOS R5 II",
    price: "$4,299",
    image: "📷",
    rating: "★★★★★",
    badge: "Best Seller",
  },
  {
    name: "Sony WH-1000XM6",
    price: "$499",
    image: "🎧",
    rating: "★★★★★",
    badge: "Popular",
  },
  {
    name: "Apple Watch Ultra",
    price: "$999",
    image: "⌚",
    rating: "★★★★★",
    badge: "New",
  },
];

export default function FeaturedProducts() {
const [cartItems, setCartItems] = useState<typeof products>([]);

const cartCount = cartItems.length;

const cartTotal = cartItems.reduce((sum, product) => {
  return sum + Number(product.price.replace(/[$,]/g, ""));
}, 0);

  return (
    <section className="max-w-7xl mx-auto py-20 px-8">
      <h2 className="text-4xl font-bold">Featured Products</h2>

      <p className="text-gray-500 mt-3">
        Popular products from Asia's top marketplaces.
      </p>

      <div className="bg-white rounded-2xl shadow-md p-6 flex justify-between items-center mb-10 mt-6">
        <div>
  <h3 className="text-2xl font-bold">
    🛒 Shopping Cart
  </h3>

  <p className="mt-2 text-gray-600">
    {cartCount} item(s)
  </p>

<p className="text-3xl font-bold text-blue-600 mt-2">
  ${cartTotal.toLocaleString()}
</p>

  <div className="mt-4">
{cartItems.map((item, index) => (
  <div
    key={index}
    className="flex justify-between items-center border-b py-2"
  >
    <div>
      <span className="text-xl">
        {item.image}
      </span>

      <span className="ml-3">
        {item.name}
      </span>
    </div>

   <div className="flex items-center gap-4">
  <span className="font-semibold text-blue-600">
    {item.price}
  </span>

  <button
    onClick={() => {
      const updatedItems = cartItems.filter((_, i) => i !== index);

      setCartItems(updatedItems);
    }}
    className="text-red-500 hover:text-red-700 font-bold"
  >
    ❌
  </button>
</div>
  </div>
))}
</div>
</div>

        <button
  onClick={() => {
    setCartItems([]);
   
  }}
  className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold transition"
>
  🗑 Clear Cart
</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
  <ProductCard
    key={product.name}
    product={product}
    onAddToCart={() => {
      setCartItems([...cartItems, product]);
    }}
  />
))}
</div>
</section>
  );
}