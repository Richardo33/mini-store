import { Link, Outlet } from "react-router-dom";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";

const products = [
  { name: "Relaxa", price: 1500, image: "/images/relaxa.png" },
  { name: "Kiss", price: 500, image: "/images/kiss.png" },
  { name: "Kopiko", price: 2500, image: "/images/kopiko.png" },
  { name: "Bimoli", price: 15000, image: "/images/bimoli.png" },
  { name: "Yupi", price: 1000, image: "/images/yupi.png" },
  { name: "Motor", price: 10000, image: "/images/motor.png" },
  { name: "Plane", price: 20000, image: "/images/plane.png" },
  { name: "Toaster", price: 100000, image: "/images/toaster.webp" },
];

export default function Products() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8 text-center p-6 w-full">
        All Products
      </h1>

      <div className="flex flex-wrap justify-center gap-6 w-full">
        {products.map((product) => (
          <Card
            key={product.name}
            className="w-[200px] p-4 rounded-lg bg-white flex flex-col items-center"
          >
            <h2 className="text-xl font-semibold text-center">
              {product.name}
            </h2>
            <Button className="mt-4 w-full" variant="secondary">
              <Link to={`${product.name}`}>View Detail</Link>
            </Button>
          </Card>
        ))}
      </div>

      <div className="mt-12 w-full">
        <Outlet />
      </div>
    </div>
  );
}
