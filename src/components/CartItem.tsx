import type { CartItem as CartItemType } from "../types/pizza";

interface CartItemProps {
  item: CartItemType;
  onRemove: (id: string) => void;
}

function CartItem({
  item,
  onRemove,
}: CartItemProps) {
  return (
    <div className="cart-item">
      <div>
        <h4>{item.pizza.name}</h4>

        <p>
          Size: {item.size}
        </p>

        <p>
          Toppings:
          {item.toppings.length > 0
            ? item.toppings.join(", ")
            : " None"}
        </p>

        <p>
          $
          {item.price.toFixed(2)}
        </p>
      </div>

      <button
        className="remove-btn"
        onClick={() =>
          onRemove(item.id)
        }
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;