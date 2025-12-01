// src/ContextProvider.jsx
import React, { createContext, useState, useEffect } from "react";
import { products as allProducts } from "./assets/asset"; // ✅ static products

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // ✅ FIXED URL (plural)
        const res = await fetch("http://localhost:5000/api/products");
        const data = await res.json();

        // ✅ Combine backend + static assets
        const combined = [
          ...allProducts,
          ...data.map((item) => ({
            ...item,
            image:
              item.image ||
              "https://via.placeholder.com/300x200?text=No+Image",
          })),
        ];

        setProducts(combined);
      } catch (err) {
        console.error("Error fetching products:", err);
        setProducts(allProducts); // fallback
      }
    };

    fetchProducts();
  }, []);

  // ✅ Hydrate user from localStorage on mount
  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setCurrentUser({ username: storedUsername });
    }
  }, []);

  // ✅ Cart Functions
  const addToCart = (product) => setCart((prev) => [...prev, product]);
  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item._id !== id));
  const clearCart = () => setCart([]);

  // ✅ Auth Functions
  const login = async ({ email, password }) => {
    const response = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || "Login failed");
    }

    const data = await response.json();
    const username = data?.username || data?.name || data?.email;
    if (username) {
      localStorage.setItem("username", username);
      setCurrentUser({ username });
    }
    return data;
  };

  const logout = () => {
    localStorage.removeItem("username");
    setCurrentUser(null);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        currentUser,
        isLoggedIn: !!currentUser,
        login,
        logout,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
