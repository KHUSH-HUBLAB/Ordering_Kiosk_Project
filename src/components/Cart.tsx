import type { CartItem as CartItemType } from "../types/pizza";

import CartItem from "./CartItem";

import "../styles/Cart.css";

interface CartProps {
  cart: CartItemType[];
  onRemove: (
    id: string
  ) => void;
  onCheckout: () => void;
}

function Cart({
  cart,
  onRemove,
  onCheckout,
}: CartProps) {
  const total =
    cart.reduce(
      (sum, item) =>
        sum + item.price,
      0
    );

  return (
    <div className="cart">

      <h2>
        🛒 Your Order
      </h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          🍕 Your cart is hungry!
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onRemove={onRemove}
            />
          ))}

          <div className="cart-total">
            Total: $
            {total.toFixed(2)}
          </div>

          <button
            className="checkout-btn"
            onClick={
              onCheckout
            }
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;