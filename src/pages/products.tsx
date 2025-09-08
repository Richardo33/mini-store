import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { ProductResponse, ProductType } from "@/types/productTypes";
import { api } from "@/services/api";
import useCart from "@/hooks/useCart";
import useAuth from "@/hooks/useAuth";

export default function Products() {
  const [data, setData] = useState<ProductResponse>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, loading: cartLoading } = useCart();
  const { token } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get<ProductResponse>("/products");
        console.log("Products fetched:", res.data);
        setData(res.data);
      } catch (error) {
        console.error("gagal fetch produk", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading products...</p>;
  }

  const handleAddToCart = (product: ProductType) => {
    addToCart({
      id: product.id,
      name: product.title,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8 text-center p-6 w-full">
        All Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
        {data.map((product) => (
          <Card
            key={product.id}
            className="w-full h-[360px] p-4 rounded-lg bg-white flex flex-col items-center justify-between shadow-md"
          >
            <div className="flex flex-col items-center">
              <img
                src={product.image}
                alt={product.title}
                className="w-32 h-32 object-contain mb-4 mx-auto"
              />
              <h2 className="text-lg font-semibold text-center line-clamp-2">
                {product.title}
              </h2>
            </div>

            <div className="w-full">
              <h4 className="text-xl font-bold text-center mb-2">
                ${product.price}
              </h4>
              {token && (
                <Button
                  className="w-full"
                  onClick={() => handleAddToCart(product)}
                  disabled={cartLoading}
                >
                  Add to Cart
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
