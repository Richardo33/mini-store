import React, { useEffect, useState } from "react";
import ProductCard from "../components/productCard";
import { fetchProducts } from "../api/product";
import { useDebounce } from "../hooks/useDebounce";
import { type Product } from "../components/dummy/productDummy";

function Home() {
  const [cartState, setCartState] = useState<{ [key: string]: boolean }>({});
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
        setCartState(Object.fromEntries(res.map((p) => [p.name, false])));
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

  const toggleCart = (name: string) => {
    setCartState((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const activeCount = Object.values(cartState).filter(Boolean).length;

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

      <h3 style={{ marginTop: "20px" }}>Total Produk di Cart: {activeCount}</h3>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.name}
            name={product.name}
            price={product.price}
            image={product.image}
            inCart={cartState[product.name]}
            toggleCart={() => toggleCart(product.name)}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
