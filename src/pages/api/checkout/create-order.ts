import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';
import { initiateUPIPayment } from '@/lib/payment-utils';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const user = getUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { name, phone, address, city, state, pincode, paymentMethod } = req.body;

  try {
    const cart = await prisma.cart.findFirst({
      where: { userId: user.userId },
      include: { items: { include: { product: true } } },
    });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const totalCents = cart.items.reduce((sum, item) => sum + item.priceSnapshot * item.quantity, 0);

    const shippingAddress = JSON.stringify({ name, phone, address, city, state, pincode });

    const order = await prisma.order.create({
      data: {
        userId: user.userId,
        totalCents,
        shippingAddress,
        paymentMethod,
        status: paymentMethod === 'COD' ? 'CONFIRMED' : 'PENDING',
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.priceSnapshot,
          })),
        },
      },
    });

    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

    if (paymentMethod === 'UPI') {
      const payment = await prisma.payment.create({
        data: {
          orderId: order.id,
          provider: 'UPI',
          amount: totalCents,
          currency: 'INR',
          status: 'PENDING',
        },
      });

      const upiResponse = await initiateUPIPayment({
        orderId: order.id,
        amount: totalCents / 100,
        currency: 'INR',
        merchantVPA: process.env.UPI_VPA || 'merchant@bank',
        callbackUrl: process.env.UPI_CALLBACK_URL || 'http://localhost:3000/api/payments/upi-callback',
      });

      await prisma.payment.update({
        where: { id: payment.id },
        data: { providerPaymentId: upiResponse.paymentId },
      });

      return res.status(200).json({
        orderId: order.id,
        paymentLink: upiResponse.paymentLink,
        qrCode: upiResponse.qrCode,
      });
    }

    res.status(200).json({ orderId: order.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create order' });
  }
}
