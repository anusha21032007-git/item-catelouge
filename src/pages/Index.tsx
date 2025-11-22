import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";

const mockProducts: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High-fidelity sound with noise cancellation.",
    price: 199.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop",
    category: "Electronics",
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Track your fitness and stay connected on the go.",
    price: 249.5,
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1964&auto=format&fit=crop",
    category: "Wearables",
  },
  {
    id: 3,
    name: "Leather Backpack",
    description: "Stylish and durable for everyday use.",
    price: 120.0,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb68c6a62?q=80&w=1887&auto=format&fit=crop",
    category: "Accessories",
  },
  {
    id: 4,
    name: "Coffee Maker",
    description: "Brew the perfect cup of coffee every morning.",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1565452344012-75b9f5dff28c?q=80&w=1887&auto=format&fit=crop",
    category: "Home Goods",
  },
  {
    id: 5,
    name: "Running Shoes",
    description: "Lightweight and comfortable for your daily run.",
    price: 110.0,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop",
    category: "Footwear",
  },
  {
    id: 6,
    name: "Sunglasses",
    description: "Protect your eyes with style.",
    price: 75.0,
    image:
      "https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1935&auto=format&fit=crop",
    category: "Accessories",
  },
];

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6 text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
              Our Latest Products
            </h1>
            <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400 mt-4">
              Discover our new collection. High-quality items curated just for
              you.
            </p>
          </div>
        </section>
        <section className="w-full py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl mb-8 text-center">
              Featured Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;