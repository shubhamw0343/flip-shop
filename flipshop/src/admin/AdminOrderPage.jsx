import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/admin.css';

const AdminOrderPage = () => {
  const [orders, setOrders] = useState([]);

  // Fetch orders from the backend
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/orders');
        setOrders(res.data);
      } catch (err) {
        console.error('Error fetching orders:', err);
      }
    };
    fetchOrders();
  }, []);

  const handleUpdateOrderStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/orders/${id}`, { status });
      setOrders(orders.map(order => order._id === id ? { ...order, status } : order));
    } catch (err) {
      console.error('Error updating order status:', err);
    }
  };

  return (
    <div className="admin-orders-container">
      <h2>📦 Manage Orders</h2>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div className="admin-order-card" key={order._id}>
            <h4>Order ID: {order._id}</h4>
            <p><strong>Customer:</strong> {order.customer.name}</p>
            <p><strong>Email:</strong> {order.customer.email}</p>
            <p><strong>Address:</strong> {order.customer.address}</p>
            <p><strong>Payment:</strong> {order.customer.paymentMethod}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Items:</strong></p>
            <ul>
              {order.items.map((item, i) => (
                <li key={i}>
                  {item.name} (x{item.quantity}) – ₹{item.price}
                </li>
              ))}
            </ul>
            <p><strong>Total:</strong> ₹{order.total}</p>
            <p><strong>Placed on:</strong> {new Date(order.createdAt).toLocaleString()}</p>
            <button onClick={() => handleUpdateOrderStatus(order._id, 'shipped')}>
              Mark as Shipped
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminOrderPage;
