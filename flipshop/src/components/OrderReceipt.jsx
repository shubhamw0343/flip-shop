import React from 'react';

function Receipt({ orderData, setCheckoutSuccess, formatPrice }) {
  if (!orderData) return null;

  return (
    <div className="receipt-overlay" role="dialog" aria-modal="true">
      <div className="checkout-receipt">
        <button className="close-receipt" onClick={() => setCheckoutSuccess(false)}>×</button>
        
        <div className="receipt-header">
          <h2>Order Confirmation</h2>
          <p>Thank you for your purchase!</p>
        </div>

        <div className="receipt-details">
          <div className="receipt-row"><span>Order Number:</span><span>#{orderData.orderId}</span></div>
          <div className="receipt-row"><span>Date:</span><span>{new Date(orderData.date).toLocaleDateString()}</span></div>
          <div className="receipt-row"><span>Email:</span><span>{orderData.customer.email}</span></div>
        </div>

        <div className="receipt-items">
          <h3>Your Items</h3>
          {orderData.items.map((item) => (
            <div key={item._id} className="receipt-item">
              <img src={item.image} alt={item.name} onError={(e) => (e.target.src = '/placeholder-product.png')} />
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

        <button className="continue-shopping" onClick={() => setCheckoutSuccess(false)}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default Receipt;