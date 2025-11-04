import Order from '../models/Order.js';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET);

export const createOrder = async (req, res) => {
  const { items, total } = req.body;
  const order = await Order.create({ items, total });
  res.json(order);
};

export const payOrder = async (req, res) => {
  const { total } = req.body;
  const paymentIntent = await stripe.paymentIntents.create({
    amount: total * 100,
    currency: 'usd'
  });
  res.json({ clientSecret: paymentIntent.client_secret });
};
