import React, { useEffect, useState } from 'react';
import axios from 'axios';
import FoodCard from '../components/FoodCard';
import Cart from '../components/Cart';

function Home() {
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/foods') // connect to backend
      .then(res => setFoods(res.data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = (food) => setCart([...cart, food]);

  return (
    <div>
      <h1>Food Delivery App</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {foods.map(food => (
          <FoodCard key={food._id} food={food} addToCart={addToCart} />
        ))}
      </div>
      <Cart cart={cart} />
    </div>
  );
}

export default Home;
