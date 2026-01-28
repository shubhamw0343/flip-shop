import React, { useState } from 'react';

function Checkout({ totalPrice, onCancel, formatPrice }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    paymentMethod: 'cash',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic to send data to your API would go here
    console.log('Order Data:', formData);
    alert('Order placed successfully!');
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h2>Checkout Details</h2>
      
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="address">Shipping Address</label>
        <textarea
          id="address"
          name="address"
          value={formData.address}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="checkout-actions">
        <button type="button" className="cancel-btn" onClick={onCancel}>
          Back to Cart
        </button>
        <button type="submit" className="confirm-btn">
          Pay {formatPrice(totalPrice)}
        </button>
      </div>
    </form>
  );
}

export default Checkout;