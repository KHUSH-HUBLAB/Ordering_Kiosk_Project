import { useState } from "react";

import type {
  Pizza,
  CartItem
} from "../types/pizza";

import Customizer from "./Customizer";

import "../styles/PizzaCard.css";

interface PizzaCardProps {
  pizza: Pizza;
  onAddToCart: (
    item: CartItem
  ) => void;
}

function PizzaCard({
  pizza,
  onAddToCart
}: PizzaCardProps) {
  const [showCustomizer, setShowCustomizer] =
    useState(false);

  return (
    <div className="pizza-card">
      <div className="pizza-image">
        {pizza.image}
      </div>

      <h3>{pizza.name}</h3>

      <p>{pizza.description}</p>

      <p className="price">
        ${pizza.basePrice.toFixed(2)}
      </p>

      <button
        className="add-btn"
        onClick={() =>
          setShowCustomizer(true)
        }
      >
        Add To Order
      </button>

      {showCustomizer && (
        <Customizer
          pizza={pizza}
          onAddToCart={onAddToCart}
          onClose={() =>
            setShowCustomizer(false)
          }
        />
      )}
    </div>
  );
}

export default PizzaCard;