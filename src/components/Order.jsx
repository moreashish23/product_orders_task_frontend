import api from "../api/api";

const USER_ID = 1; // test user

export default function Order() {

  const placeOrder = () => {
    api.post(`/user/order/${USER_ID}`)
      .then(() => alert("Order placed successfully"))
      .catch(err => alert(err.response?.data?.message));
  };

  return (
    <div>
      <h3>User - Order</h3>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}
