import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { Card } from "../components/ui/card";

export default function ProductDetail() {
  const { name } = useParams<{ name: string }>();
  const product = products.find((p) => p.name === name);

  if (!product) return <p className="text-center mt-6">Pilih produk dulu</p>;

  return (
    <div className="flex justify-center mt-8">
      <Card className="w-full max-w-md p-6 rounded-lg shadow-lg bg-white flex flex-col items-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-48 h-48 object-cover mb-4 rounded"
        />
        <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
        <p className="text-lg font-medium text-gray-700 mb-4">
          Rp {product.price.toLocaleString()}
        </p>
      </Card>
    </div>
  );
}
