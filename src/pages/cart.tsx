import { useCart } from "../context/cartContext";
import { Card } from "../components/ui/card";

export default function Cart() {
  const { cart } = useCart();

  if (cart.length === 0) {
    return <p className="text-center mt-6">Cart masih kosong.</p>;
  }

  return (
    <div className="w-full px-4 py-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-2 text-center p-2 w-full">
        My Cart
      </h1>

      <div className="flex flex-wrap justify-center gap-6 w-full bg-green-100">
        {cart.map((product) => (
          <Card
            key={product.name}
            className="w-full sm:w-[35%] md:w-[25%] lg:w-[15%] p-4 rounded-lg shadow-md bg-white flex flex-col items-center"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-32 h-32 object-cover mb-4 rounded"
            />
            <h2 className="text-xl font-semibold text-center">
              {product.name}
            </h2>
            <p className="text-gray-700 text-center">
              Rp {product.price.toLocaleString()}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
