# 🍕 Pizza Palace Kiosk

A self-service pizza ordering kiosk built with **React + TypeScript + Vite**.

Customers can:

* Browse pizza menu
* Customize pizza size
* Select toppings
* Add pizzas to cart
* View order total
* Remove items from cart
* Place an order
* Receive an order confirmation number

---

## 🚀 Technologies Used

* React
* TypeScript
* Vite
* CSS3

---

## 📂 Project Structure

```text
src/
│
├── types/
│   └── pizza.ts
│
├── data/
│   └── pizzas.ts
│
├── components/
│   ├── Menu.tsx
│   ├── PizzaCard.tsx
│   ├── Customizer.tsx
│   ├── Cart.tsx
│   ├── CartItem.tsx
│   └── Confirmation.tsx
│
├── styles/
│   ├── Menu.css
│   ├── PizzaCard.css
│   ├── Customizer.css
│   ├── Cart.css
│   └── App.css
│
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```

---

## 📦 Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project folder:

```bash
cd pizza-palace
```

Install dependencies:

```bash
npm install
```

---

## ▶️ Run the Project

Start the development server:

```bash
npm run dev
```

Vite will display a local URL similar to:

```text
http://localhost:5173
```

Open the URL in your browser.

---

## 🏗 Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🍕 Features

### Menu

* Displays 5 pizzas
* Name
* Description
* Base price
* Pizza emoji image

### Customization

* Small size
* Medium size (+$3)
* Large size (+$6)

Toppings:

* Extra Cheese
* Mushrooms
* Olives

Each topping adds $1.50.

### Cart

* View selected pizzas
* View size and toppings
* Remove items
* Running order total

### Checkout

* Place Order button
* Random order number generated
* Order confirmation screen
* Cart reset after new order

---

## 🎯 Assignment Requirements Covered

✅ React Components

✅ Props

✅ State Management

✅ Event Handling

✅ List Rendering using map()

✅ TypeScript Interfaces

✅ Separate CSS Files

✅ Responsive Layout

✅ Cart Functionality

✅ Pizza Customization

✅ Order Confirmation

---

## ⚠️ One Challenge Faced

Managing pizza customization and dynamically calculating prices based on size and toppings.

### Solution

Used React state (`useState`) to track selected size and toppings, then calculated the total price before adding the item to the cart.

---

## 👨‍💻 Author

Pizza Palace Kiosk Project

Khushleen
