export default function Cart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const total = cart.reduce((sum, item) => sum + item.price, 10);

  return (
    <div>
      <h2>Cart</h2>
      {cart.map((item, i) => (
        <p key={i}>{item.name} - ₹{item.price}</p>
      ))}
      <h3>Total: ₹{total}</h3>
    </div>
  );
}
