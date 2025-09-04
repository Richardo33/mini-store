import { Link, Outlet } from "react-router-dom";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { useEffect, useState } from "react";
import type { ProductResponse } from "@/types/productTypes";
import { api } from "@/services/api";

export default function Products() {
  const [data, setData] = useState<ProductResponse>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get<ProductResponse>("/products");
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

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8 text-center p-6 w-full">
        All Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
        {data.map((product) => (
          <Card
            key={product.id}
            className="w-full h-[320px] p-4 rounded-lg bg-white flex flex-col items-center justify-between shadow-md"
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
              <Button className="w-full" variant="secondary">
                <Link to={`${product.id}`}>View Detail</Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-12 w-full">
        <Outlet />
      </div>
    </div>
  );
}
