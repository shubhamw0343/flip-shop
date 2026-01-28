import React, { useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    paymentMethod: 'cash',
  });

  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price).replace('.00', '');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const sanitizeInput = (input) => {
    return input.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    if (!formData.name.trim() || !formData.email.trim() || !formData.address.trim()) {
      alert('Please fill in all required fields');
      setIsProcessing(false);
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      setIsProcessing(false);
      return;
    }

    if (formData.address.trim().length < 10) {
      alert('Please enter a complete address (minimum 10 characters)');
      setIsProcessing(false);
      return;
    }

    if (cart.length === 0) {
      alert('Your cart is empty. Cannot place order.');
      setIsProcessing(false);
      return;
    }

    try {
      const newOrder = {
        customer: {
          name: sanitizeInput(formData.name),
          email: sanitizeInput(formData.email),
          address: sanitizeInput(formData.address),
          paymentMethod: formData.paymentMethod
        },
        items: cart,
        total: totalPrice,
        date: new Date().toISOString(),
      };

      const token = localStorage.getItem('token');

      const response = await axios.post(
        'http://localhost:5000/api/orders',
        newOrder,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 201 || response.data.success) {
        setOrderData({
          ...newOrder,
          orderId: response.data.orderId || Math.random().toString(36).substr(2, 9).toUpperCase(),
        });
        setCheckoutSuccess(true);
        clearCart();
      } else {
        throw new Error(response.data.message || 'Checkout failed');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      if (error.response) {
        alert(error.response.data.message || 'Checkout failed. Please try again.');
      } else if (error.request) {
        alert('Network error. Please check your connection.');
      } else {
        alert('An unexpected error occurred.');
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="cart-container">
      <h1 className="cart-title">Your Cart 🛒</h1>

      {checkoutSuccess && orderData && (
        <div className="receipt-overlay" role="dialog" aria-modal="true" aria-labelledby="receipt-heading">
          <div className="checkout-receipt">
            <button
              className="close-receipt"
              onClick={() => setCheckoutSuccess(false)}
              aria-label="Close receipt"
            >
              ×
            </button>
            <div className="receipt-header">
              <h2 id="receipt-heading">Order Confirmation</h2>
              <p>Thank you for your purchase!</p>
            </div>

            <div className="receipt-details">
              <div className="receipt-row">
                <span>Order Number:</span>
                <span>#{orderData.orderId}</span>
              </div>
              <div className="receipt-row">
                <span>Date:</span>
                <span>{new Date(orderData.date).toLocaleDateString()}</span>
              </div>
              <div className="receipt-row">
                <span>Email:</span>
                <span>{orderData.customer.email}</span>
              </div>
            </div>

            <div className="receipt-items">
              <h3>Your Items</h3>
              {orderData.items.map((item) => (
                <div key={item._id} className="receipt-item">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    onError={(e) => (e.target.src = '/placeholder-product.png')}
                  />
                  <div>
                    <p>{item.name}</p>
                    <p>{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="receipt-total">
              <div className="receipt-row">
                <span>Total:</span>
                <span>{formatPrice(orderData.total)}</span>
              </div>
            </div>

            <button
              className="continue-shopping"
              onClick={() => setCheckoutSuccess(false)}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {cart.length === 0 && !checkoutSuccess ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items" role="list">
            {cart.map((item) => (
              <div key={item._id} className="cart-item" role="listitem">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-img"
                  onError={(e) => (e.target.src = '/placeholder-product.png')}
                />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>{formatPrice(item.price * item.quantity)}</p>
                  <p>Quantity: {item.quantity}</p>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item._id)}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: {formatPrice(totalPrice)}</h3>

            {!isCheckingOut ? (
              <button
                className="checkout-btn"
                onClick={() => setIsCheckingOut(true)}
                aria-label="Proceed to checkout"
              >
                Proceed to Checkout
              </button>
            ) : (
              <form className="checkout-form" onSubmit={handleCheckout}>
                <h3>Checkout Details</h3>

                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="address">Shipping Address *</label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                    minLength="10"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="paymentMethod">Payment Method</label>
                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleInputChange}
                  >
                    <option value="cash">Cash on Delivery</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="upi">UPI</option>
                  </select>
                </div>

                <div className="checkout-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setIsCheckingOut(false)}
                    disabled={isProcessing}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="confirm-btn"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <span className="spinner" aria-hidden="true"></span>
                        <span aria-live="polite">Processing...</span>
                      </>
                    ) : (
                      'Place Order'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
