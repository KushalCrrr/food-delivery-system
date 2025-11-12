import React, { useEffect, useState } from "react";
import axios from "axios";

const TOKEN = localStorage.getItem("token");

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/orders", {
      headers: { Authorization: `Bearer ${TOKEN}` }
    }).then(res => setOrders(res.data));
  }, []);
  return (
    <div>
      <h2>All Orders</h2>
      <ul>
        {orders.map(order => (
          <li key={order.id}>
            Order #{order.id} - User: {order.user_id} - Total: {order.total}
            {/* Add order status/actions here */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminOrders;