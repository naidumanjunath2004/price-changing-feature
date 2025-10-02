import React, { useState } from 'react';

// --- CSS styles:styled-components ---
const styles = `
.wcer-price-card {
  max-width: 450px;
  margin: 2em auto;
  padding: 1.5em;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.wcer-price-label {
  font-size: 1.1rem;
  color: #555;
  margin-bottom: 0.5em;
}
.wcer-price-value {
  font-size: 2.3rem;
  color: #275dad;
  margin-bottom: 0.6em;
  font-weight: bold;
}
.wcer-coupon-form {
  display: flex;
  gap: 0.5em;
  margin-bottom: 0.6em;
  width: 100%;
  justify-content: center;
}
.wcer-input {
  padding: 0.6em;
  border: 1px solid #ccc;
  border-radius: 7px;
  font-size: 1rem;
  width: 60%;
}
.wcer-apply-btn {
  background: #275dad;
  color: #fff;
  border: none;
  padding: 0.6em 1em;
  border-radius: 7px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}
.wcer-apply-btn:hover {
  background: #183c73;
}
.wcer-error {
  color: #db2222;
  background: #fff4f4;
  padding: 0.4em 0.7em;
  font-size: 0.95rem;
  border-radius: 6px;
  margin-top: 0.4em;
}
.wcer-applied-msg {
  color: #217a34;
  font-size: 1rem;
  margin-bottom: 0.4em;
  font-weight: 500;
}
@media (max-width: 600px) {
  .wcer-price-card {
    padding: 1em;
    max-width: 98vw;
  }
  .wcer-input {
    font-size: 0.95rem;
    width: 50%;
  }
  .wcer-price-value {
    font-size: 1.5rem;
  }
}
`;

// Inject CSS if not using a separate file
if (typeof document !== 'undefined' && !document.getElementById('wcer-styles')) {
  const styleTag = document.createElement('style');
  styleTag.id = 'wcer-styles';
  styleTag.innerHTML = styles;
  document.head.appendChild(styleTag);
}

// --- COUPONS for demo ---
const COUPONS = {
  'SAVE10': 0.10,  // 10% discount
  'SAVE20': 0.20,  // 20% discount
  'FLAT50': 50,    // Flat ₹50 discount
};

function validateCoupon(code, basePrice) {
  if (COUPONS.hasOwnProperty(code)) {
    const val = COUPONS[code];
    if (val > 1) {
      return Math.max(basePrice - val, 0);
    } else {
      return Math.round(basePrice * (1 - val));
    }
  }
  return null;
}

export default function ProductPrice({ basePrice = 499 }) {
  const [price, setPrice] = useState(basePrice);
  const [coupon, setCoupon] = useState('');
  const [error, setError] = useState('');
  const [applied, setApplied] = useState('');

  function handleApply(e) {
    e.preventDefault();
    const updatedPrice = validateCoupon(coupon.trim().toUpperCase(), basePrice);
    if (updatedPrice !== null) {
      setPrice(updatedPrice);
      setApplied(coupon.toUpperCase());
      setError('');
    } else {
      setPrice(basePrice);
      setApplied('');
      setError('Invalid or expired coupon code.');
    }
  }

  function handleChange(e) {
    setCoupon(e.target.value);
    setError('');
  }

  return (
    <div className="wcer-price-card">
      <div className="wcer-price-label">Product Price:</div>
      <div className="wcer-price-value">₹{price}</div>
      {applied && (
        <div className="wcer-applied-msg">
          Coupon <b>{applied}</b> applied!
        </div>
      )}
      <form className="wcer-coupon-form" onSubmit={handleApply}>
        <input
          type="text"
          className="wcer-input"
          placeholder="Enter coupon code"
          value={coupon}
          onChange={handleChange}
        />
        <button
          type="submit"
          className="wcer-apply-btn"
        >
          Apply Coupon
        </button>
      </form>
      {error && <div className="wcer-error">{error}</div>}
    </div>
  );
}
