import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, total } = useCart();

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>Cart is empty. <Link to="/">Shop now</Link></p>
      ) : (
        <>
          <ul>
            {items.map((i) => (
              <li key={i.id}>
                {i.name} x {i.qty} = ${(i.price * i.qty).toFixed(2)}
              </li>
            ))}
          </ul>
          <h3>Total: ${total.toFixed(2)}</h3>
          <Link to="/checkout"><button>Proceed to Checkout</button></Link>
        </>
      )}
    </div>
  );
}