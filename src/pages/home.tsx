import { useCart } from "../context/cartContext";
import ProductCard from "../components/productCard";
import { fetchProducts } from "../api/product";
import { useDebounce } from "../hooks/useDebounce";
import { type Product } from "../components/dummy/productDummy";
import { useEffect, useState } from "react";

function Home() {
  const { cart, toggleCart } = useCart(); // pakai context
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
    setError(filtered.length === 0 ? "Product not found" : null);
  }, [debouncedSearch, allProducts]);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Product Search</h1>

      <input
        type="text"
        placeholder="Cari produk..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {loading && <p className="loading-text">Loading...</p>}
      {error && <p className="error-text">{error}</p>}

      <h3 style={{ marginTop: "20px" }}>Total Produk di Cart: {cart.length}</h3>

      <div className="product-list">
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
