import { pizzas } from "../data/pizzas";
import type { Pizza, CartItem } from "../types/pizza";
import PizzaCard from "./PizzaCard";

import "../styles/Menu.css";

interface MenuProps {
  onAddToCart: (item: CartItem) => void;
}

function Menu({ onAddToCart }: MenuProps) {
  return (
    <section className="menu">
      <h2 className="menu-title">
        🍕 Our Pizza Menu
      </h2>

      <div className="menu-grid">
        {pizzas.map((pizza: Pizza) => (
          <PizzaCard
            key={pizza.id}
            pizza={pizza}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default Menu;