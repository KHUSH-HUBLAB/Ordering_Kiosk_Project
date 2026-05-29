import { useState } from "react";

import type {
  CartItem,
} from "./types/pizza";

import Menu from "./components/Menu";
import Cart from "./components/Cart";
import Confirmation from "./components/Confirmation";

import "./styles/App.css";

function App() {
  const [cart, setCart] =
    useState<CartItem[]>([]);

  const [
    orderPlaced,
    setOrderPlaced,
  ] = useState(false);

  const [
    orderNumber,
    setOrderNumber,
  ] = useState(0);

  const addToCart = (
    item: CartItem
  ) => {
    setCart((prev) => [
      ...prev,
      item,
    ]);
  };

  const removeFromCart = (
    id: string
  ) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          item.id !== id
      )
    );
  };

  const total =
    cart.reduce(
      (sum, item) =>
        sum + item.price,
      0
    );

  const placeOrder = () => {
    setOrderNumber(
      Math.floor(
        100000 +
          Math.random() *
            900000
      )
    );

    setOrderPlaced(true);
  };

  const startNewOrder =
    () => {
      setCart([]);
      setOrderPlaced(false);
    };

  if (orderPlaced) {
    return (
      <Confirmation
        orderNumber={
          orderNumber
        }
        total={total}
        onNewOrder={
          startNewOrder
        }
      />
    );
  }

  return (
    <div className="app">

      <header>
        <h1>
          🍕 Pizza Palace
        </h1>
      </header>

      <div className="container">

        <div>
          <Menu
            onAddToCart={
              addToCart
            }
          />
        </div>

        <div>
          <Cart
            cart={cart}
            onRemove={
              removeFromCart
            }
            onCheckout={
              placeOrder
            }
          />
        </div>

      </div>
    </div>
  );
}

export default App;