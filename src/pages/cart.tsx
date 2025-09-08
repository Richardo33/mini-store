import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import useCart from "@/hooks/useCart";

export default function Cart() {
  const { cartItems, updateQuantity, removeItem, loading } = useCart();

  if (cartItems.length === 0) {
    return <p className="text-center mt-6">Cart masih kosong.</p>;
  }

  return (
    <div className="w-full px-4 py-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4 text-center">My Cart</h1>

      <div className="flex flex-wrap justify-center gap-6 w-full">
        {cartItems.map((item) => (
          <Card
            key={item.id}
            className="w-full sm:w-[40%] md:w-[30%] lg:w-[20%] p-4 rounded-lg shadow-md bg-white flex flex-col justify-between"
          >
            <div className="flex flex-col items-center">
              <img
                src={item.image}
                alt={item.name}
                className="w-32 h-32 object-contain mb-4"
              />
              <h2 className="text-lg font-semibold text-center">{item.name}</h2>
            </div>

            <div className="mt-4 flex flex-col items-center gap-3">
              <p className="text-gray-700 text-center">
                ${item.price.toFixed(2)}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={loading || item.quantity <= 1}
                >
                  -
                </Button>
                <span>{item.quantity}</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  disabled={loading}
                >
                  +
                </Button>
              </div>

              <Button
                size="sm"
                variant="destructive"
                onClick={() => removeItem(item.id)}
                disabled={loading}
                className="w-full"
              >
                Remove
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
