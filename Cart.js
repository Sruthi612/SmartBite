import React from 'react';
import { Link } from 'react-router-dom';

function Cart({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Cart</h2>
      {cart.map((item, index) => (
        <p key={index}>{item.name} - ${item.price}</p>
      ))}
      <h3>Total: ${total}</h3>
      <Link to="/checkout"><button>Go to Checkout</button></Link>
    </div>
  );
}

export default Cart;
