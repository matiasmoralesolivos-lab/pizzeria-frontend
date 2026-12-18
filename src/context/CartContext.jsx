
import { createContext, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // AGREGAR PRODUCTO
  const addToCart = (product) => {
    const productExists = cart.find(
      (item) => item.id === product.id && item.type === product.type
    );

    if (productExists) {
      setCart(
        cart.map((item) =>
          item.id === product.id && item.type === product.type
            ? { ...item, count: item.count + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          count: 1,
        },
      ]);
    }
  };

  // AUMENTAR
  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, count: item.count + 1 }
          : item
      )
    );
  };

  // DISMINUIR
  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, count: item.count - 1 }
            : item
        )
        .filter((item) => item.count > 0)
    );
  };

  // TOTAL
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.count,
    0
  );

  // VACIAR CARRITO
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
