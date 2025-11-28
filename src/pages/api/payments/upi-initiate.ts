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

  const { orderId } = req.body;

  try {
    const order = await prisma.order.findFirst({
      where: { id: orderId, userId: user.userId },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const upiResponse = await initiateUPIPayment({
      orderId: order.id,
      amount: order.totalCents / 100,
      currency: 'INR',
      merchantVPA: process.env.UPI_VPA || 'merchant@bank',
      callbackUrl: process.env.UPI_CALLBACK_URL || 'http://localhost:3000/api/payments/upi-callback',
    });

    res.status(200).json(upiResponse);
  } catch (error) {
    res.status(500).json({ error: 'Failed to initiate UPI payment' });
  }
}
