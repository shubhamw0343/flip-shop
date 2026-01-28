import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/admin.css';

const AdminDashboard = () => {
  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h3>Admin Panel</h3>
        <ul>
          <li><Link to="/admin/products">Products</Link></li>
          <li><Link to="/admin/orders">Orders</Link></li>
          <li><Link to="/admin/users">Users</Link></li>
        </ul>
      </aside>
      
    </div>
  );
};

export default AdminDashboard;
