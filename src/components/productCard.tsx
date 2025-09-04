import { useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "../components/ui/card";
// import "../styles/productCard.css";

type ProductCardProps = {
  name: string;
  price: number;
  image: string;
  inCart: boolean;
  toggleCart: () => void;
  showDetailButton?: boolean;
  onViewDetail?: () => void;
};

function ProductCard({
  name,
  price,
  image,
  inCart,
  toggleCart,
}: ProductCardProps) {
  const navigate = useNavigate();

  return (
    <Card
      className={`w-64 transition hover:shadow-lg ${
        inCart ? "opacity-70" : ""
      }`}
    >
      <CardHeader className="flex flex-col items-center">
        <img
          src={image}
          alt={name}
          className="w-40 h-40 object-cover rounded-lg cursor-pointer"
          onClick={() => navigate(name)}
        />
      </CardHeader>

      <CardContent className="flex flex-col items-center text-center">
        <CardTitle className="text-lg font-semibold text-gray-800">
          {name}
        </CardTitle>
        <p className="text-gray-600 text-sm mt-1">
          Rp {price.toLocaleString()}
        </p>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2">
        <p className="text-sm text-gray-700">
          {inCart ? "In Cart" : "Add to Cart"}
        </p>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={inCart}
            onChange={toggleCart}
            className="sr-only peer"
          />
          <div className="w-10 h-5 bg-gray-300 rounded-full peer-checked:bg-blue-500 transition"></div>
          <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-md transition peer-checked:translate-x-5"></div>
        </label>
      </CardFooter>
    </Card>
  );
}

export default ProductCard;
