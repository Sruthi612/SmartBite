import React, { useEffect, useState } from 'react';
import axios from 'axios';

function OrderTrack() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/orders')
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Order Tracking</h1>
      {orders.map(order => (
        <div key={order._id}>
          <p>User: {order.user}</p>
          <p>Items: {order.items.map(item => item.name).join(', ')}</p>
          <p>Status: {order.status}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default OrderTrack;
