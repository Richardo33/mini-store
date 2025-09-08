import { BrowserRouter, Routes, Route } from "react-router-dom";
import Products from "./pages/products";
import Cart from "./pages/cart";
import Navbar from "./components/navbar";
import { AuthProvider } from "./context/authProvider";
import PrivateRoute from "./routes/privateRoute";
import Dashboard from "./pages/dashboard";
import { CartProvider } from "./context/cartProvider";
import Login from "./pages/login";

function App() {
  return (
    <div className="app-container min-h-screen bg-gradient-to-br from-[#74ebd5] to-[#9face6]">
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route
                path="/"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />

              <Route path="/products" element={<Products />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
