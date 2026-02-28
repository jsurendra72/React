export default function Admin() {
  const user = JSON.parse(localStorage.getItem("user"));
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <h3>Registered User</h3>
      {user && <p>{user.name} - {user.email}</p>}

      <h3>Orders</h3>
      {cart.map((item, i) => (
        <p key={i}>{item.name} - ₹{item.price}</p>
      ))}
    </div>
  );
}
