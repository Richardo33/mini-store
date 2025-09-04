import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Card } from "../components/ui/card";
import { api } from "@/services/api";

type ProductType = {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
};

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (!id) return;
        const res = await api.get<ProductType>(`/products/${id}`);
        setProduct(res.data);
      } catch (error) {
        console.error("Gagal fetch detail produk", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p className="text-center mt-6">Loading detail produk...</p>;
  }

  if (!product) {
    return <p className="text-center mt-6">Produk tidak ditemukan</p>;
  }

  return (
    <div className="flex justify-center mt-8 px-4">
      <Card className="w-full max-w-lg p-6 rounded-lg shadow-lg bg-white">
        <div className="flex flex-col items-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-48 h-48 object-contain mb-6"
          />
          <h2 className="text-2xl font-bold mb-2 text-center">
            {product.title}
          </h2>
          <p className="text-xl font-bold  mb-4">${product.price}</p>
          <p className="text-gray-700 text-center">{product.description}</p>
        </div>
      </Card>
    </div>
  );
}
