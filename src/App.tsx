import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Products from "./pages/products";
import ProductDetail from "./pages/productDetail";
import Cart from "./pages/cart";
import Login from "./pages/login";
import Navbar from "./components/navbar";
import { AuthProvider } from "./context/authProvider";
import PrivateRoute from "./routes/privateRoute";
import Dashboard from "./pages/dashboard";

function App() {
  return (
    <div className="app-container min-h-screen bg-gradient-to-br from-[#74ebd5] to-[#9face6]">
      <AuthProvider>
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
            <Route path="/products" element={<Products />}>
              <Route
                path=":id"
                element={
                  <PrivateRoute>
                    <ProductDetail />
                  </PrivateRoute>
                }
              />
            </Route>
            <Route path="/home" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;
