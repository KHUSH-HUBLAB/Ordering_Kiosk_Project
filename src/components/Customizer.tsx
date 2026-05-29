import { useState } from "react";

import type {
  Pizza,
  CartItem,
} from "../types/pizza";

import "../styles/Customizer.css";

interface CustomizerProps {
  pizza: Pizza;
  onAddToCart: (
    item: CartItem
  ) => void;
  onClose: () => void;
}

const toppingsList = [
  "Extra Cheese",
  "Mushrooms",
  "Olives",
];

function Customizer({
  pizza,
  onAddToCart,
  onClose,
}: CustomizerProps) {
  const [size, setSize] =
    useState("Small");

  const [toppings, setToppings] =
    useState<string[]>([]);

  const handleToppingChange = (
    topping: string
  ) => {
    if (
      toppings.includes(topping)
    ) {
      setToppings(
        toppings.filter(
          (t) => t !== topping
        )
      );
    } else {
      setToppings([
        ...toppings,
        topping,
      ]);
    }
  };

  const calculatePrice = () => {
    let total =
      pizza.basePrice;

    if (size === "Medium")
      total += 3;

    if (size === "Large")
      total += 6;

    total +=
      toppings.length * 1.5;

    return total;
  };

  const handleAddToCart =
    () => {
      const cartItem: CartItem =
        {
          id:
            crypto.randomUUID(),
          pizza,
          size,
          toppings,
          price:
            calculatePrice(),
        };

      onAddToCart(cartItem);

      onClose();
    };

  return (
    <div className="customizer-overlay">
      <div className="customizer">

        <h2>
          Customize Your Pizza
        </h2>

        <h3>
          {pizza.image}
          {" "}
          {pizza.name}
        </h3>

        <div className="form-group">
          <label>
            Choose Size
          </label>

          <select
            value={size}
            onChange={(e) =>
              setSize(
                e.target.value
              )
            }
          >
            <option value="Small">
              Small
            </option>

            <option value="Medium">
              Medium (+$3)
            </option>

            <option value="Large">
              Large (+$6)
            </option>
          </select>
        </div>

        <div className="form-group">
          <label>
            Toppings
          </label>

          {toppingsList.map(
            (topping) => (
              <label
                key={topping}
                className="checkbox"
              >
                <input
                  type="checkbox"
                  checked={toppings.includes(
                    topping
                  )}
                  onChange={() =>
                    handleToppingChange(
                      topping
                    )
                  }
                />

                {topping}
                {" "}
                (+$1.50)
              </label>
            )
          )}
        </div>

        <h3 className="total-price">
          Total: $
          {calculatePrice().toFixed(
            2
          )}
        </h3>

        <div className="actions">

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="add-cart-btn"
            onClick={
              handleAddToCart
            }
          >
            Add To Cart
          </button>

        </div>
      </div>
    </div>
  );
}

export default Customizer;