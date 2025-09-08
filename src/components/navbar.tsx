import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import useAuth from "@/hooks/useAuth";

export default function Navbar() {
  const { token, logout } = useAuth();
  return (
    <nav className="flex justify-center gap-4 py-8 bg-cyan-500">
      {token && (
        <Button asChild variant="ghost" className="w-32">
          <Link to="/">Dashboard</Link>
        </Button>
      )}
      {/* {token && (
        <Button asChild variant="ghost" className="w-32">
          <Link to="/home">Home</Link>
        </Button>
      )} */}
      <Button asChild variant="ghost" className="w-32">
        <Link to="/products">Products</Link>
      </Button>
      {token && (
        <Button asChild variant="ghost" className="w-32">
          <Link to="/cart">Cart</Link>
        </Button>
      )}

      {token ? (
        <Button onClick={logout} variant="destructive" className="w-32">
          Logout
        </Button>
      ) : (
        <Button asChild variant="ghost" className="w-32">
          <Link to="/login">Login</Link>
        </Button>
      )}
    </nav>
  );
}
