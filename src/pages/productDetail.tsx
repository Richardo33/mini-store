import { Button } from "../components/ui/button";
import type { CartItem } from "../types/cart";
import useCart from "@/hooks/useCart";

type ProductType = {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
};

export default function ProductDetail({ product }: { product: ProductType }) {
  const { addToCart, loading } = useCart();

  const handleAdd = () => {
    const item: CartItem = {
      id: product.id,
      name: product.title,
      price: product.price,
      quantity: 1,
    };
    addToCart(item);
  };

  return (
    <div className="flex flex-col items-center text-center p-4">
      <img
        src={product.image}
        alt={product.title}
        className="w-48 h-48 object-contain mb-4"
      />
      <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
      <p className="text-xl font-semibold mb-2">${product.price}</p>
      <p className="text-gray-600 mb-4">{product.description}</p>

      <Button onClick={handleAdd} disabled={loading}>
        {loading ? "Adding..." : "Add to Cart"}
      </Button>
    </div>
  );
}
