import useCart from "@/hooks/useCart";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Cart() {
  const { cartItems, updateQuantity, removeItem, loading } = useCart();

  if (cartItems.length === 0) {
    return (
      <Card className="p-6 text-center shadow-md">
        <p className="text-gray-600"></p>
      </Card>
    );
  }

  return (
    <Card className="p-6 shadow-md">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b pb-3"
          >
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-gray-600">${item.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(e) =>
                  updateQuantity(item.id, parseInt(e.target.value) || 1)
                }
                disabled={loading}
                className="w-16"
              />
              <Button
                variant="destructive"
                size="sm"
                onClick={() => removeItem(item.id)}
                disabled={loading}
              >
                Remove
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-between font-semibold">
        <span>Total:</span>
        <span>
          $
          {cartItems
            .reduce((acc, item) => acc + item.price * item.quantity, 0)
            .toFixed(2)}
        </span>
      </div>
    </Card>
  );
}
