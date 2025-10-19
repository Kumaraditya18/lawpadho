import Razorpay from "razorpay";
import Payment from "../models/Payment.js";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export const createOrder = async (req, res, next) => {
  try {
    const { amount, currency } = req.body;
    const options = { amount: amount * 100, currency: currency || "INR" };
    const order = await razorpay.orders.create(options);
    const payment = await Payment.create({
      user: req.user._id,
      amount,
      currency,
      razorpayOrderId: order.id,
    });
    res.status(201).json({ order, paymentId: payment._id });
  } catch (error) {
    next(error);
  }
};

export const verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentId } = req.body;
    await Payment.findByIdAndUpdate(paymentId, {
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      status: "paid",
    });
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
};
