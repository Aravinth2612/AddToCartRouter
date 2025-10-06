import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Navbar from "./Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CartPage from "./CartPage";

function App() {
  const [products, setProducts] = useState([])
  const [cartItems, setCartItems] = useState([]);

  let getProducts = async () => {
    const productsData = await fetch("https://fakestoreapi.com/products");
    const productResult = await productsData.json()
    setProducts(productResult)
  };

  useEffect(() => {
    getProducts();
  }, []);

  const handleAddToCart = (product) => {
    setCartItems((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleDecrease = (product) => {
    setCartItems((prevCart) =>
      prevCart
        .map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item completely
  const handleRemove = (product) => {
    setCartItems((prevCart) => prevCart.filter((item) => item.id !== product.id));
  };
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <Navbar cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} />

        <Routes>
          <Route
            path="/"
            element={
              <main className="max-w-7xl mx-auto px-5 py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      handleAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </main>
            }
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cartItems={cartItems}
                handleAddToCart={handleAddToCart}
                handleDecrease={handleDecrease}
                handleRemove={handleRemove}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
