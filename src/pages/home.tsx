import { useCart } from "../context/cartContext";
import ProductCard from "../components/productCard";
import { fetchProducts } from "../api/product";
import { useDebounce } from "../hooks/useDebounce";
import { type Product } from "../components/dummy/productDummy";
import { useEffect, useState } from "react";

function Home() {
  const { cart, toggleCart } = useCart();
  const [search, setSearch] = useState("");
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    setLoading(true);
    fetchProducts("")
      .then((res) => {
        setAllProducts(res);
        setProducts(res);
      })
      .catch(() => setError("Terjadi kesalahan saat mengambil produk."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!debouncedSearch) {
      setProducts(allProducts);
      setError(null);
      return;
    }

    const filtered = allProducts.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    setProducts(filtered);
    setError(filtered.length === 0 ? "Produk tidak ditemukan" : null);
  }, [debouncedSearch, allProducts]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">Product Search</h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {loading && <p className="text-center text-gray-600">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      <h3 className="text-center mt-4 mb-8">
        Total Produk di Cart:{" "}
        <span className="font-semibold">{cart.length}</span>
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.name}
            name={product.name}
            price={product.price}
            image={product.image}
            inCart={!!cart.find((p) => p.name === product.name)}
            toggleCart={() => toggleCart(product)}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
