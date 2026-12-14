import { useState } from "react";
import { useCart } from "../context/CartContext";

const sampleProducts = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Headphones", price: 59.99 },
  { id: 3, name: "Keyboard", price: 29.5 },
];

export default function ProductList({ products = sampleProducts }) {
  const [search, setSearch] = useState("");
  const { addToCart, count } = useCart();

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>
      <p>Cart items: {count}</p>
      <input
        placeholder="Search products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {filtered.map((p) => (
          <li key={p.id}>
            <span>{p.name}</span> - <span>${p.price}</span>{" "}
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}