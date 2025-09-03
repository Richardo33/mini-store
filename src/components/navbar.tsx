import { Link } from "react-router-dom";
import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <nav className="flex justify-center gap-4 py-8 bg-cyan-500">
      <Button asChild variant="ghost" className="w-32">
        <Link to="/">Home</Link>
      </Button>
      <Button asChild variant="ghost" className="w-32">
        <Link to="/products">Products</Link>
      </Button>
      <Button asChild variant="ghost" className="w-32">
        <Link to="/cart">Cart</Link>
      </Button>
    </nav>
  );
}
