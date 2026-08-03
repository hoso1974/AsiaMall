type Product = {
  name: string;
  price: string;
  image: string;
  rating: string;
  badge: string;
};

type ProductCardProps = {
  product: Product;
  onAddToCart: () => void;
};

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <div className="text-7xl text-center">
        {product.image}
      </div>

      <span className="inline-block mt-5 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-semibold">
        {product.badge}
      </span>

      <h3 className="text-xl font-bold mt-4">
        {product.name}
      </h3>

      <p className="text-yellow-500 mt-2">
        {product.rating}
      </p>

      <p className="text-2xl font-bold text-blue-600 mt-3">
        {product.price}
      </p>

      <button
        onClick={onAddToCart}
        className="w-full mt-6 bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-300 text-white py-3 rounded-xl font-semibold"
      >
        ➕ Add to Cart
      </button>
    </div>
  );
}