import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const [orderId, setOrderId] = useState(null);

  const placeOrder = () => {
    setOrderId("ORD-" + Date.now());
    clearCart();
  };

  if (orderId)
    return (
      <div style={{ padding: 20 }}>
        <h2>Order Confirmed ✅</h2>
        <p>Your order ID: {orderId}</p>
        <Link to="/">Continue Shopping</Link>
      </div>
    );

  return (
    <div style={{ padding: 20 }}>
      <h2>Checkout</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {items.map((i) => (
              <li key={i.id}>
                {i.name} x {i.qty} - ${(i.price * i.qty).toFixed(2)}
              </li>
            ))}
          </ul>
          <h3>Total: ${total.toFixed(2)}</h3>
          <button onClick={placeOrder}>Place Order (Mock Payment)</button>
        </>
      )}
    </div>
  );
}