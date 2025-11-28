import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { validateUPICallback } from '@/lib/payment-utils';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { orderId, paymentId, status, signature } = req.body;

  if (!validateUPICallback(req.body)) {
    return res.status(400).json({ error: 'Invalid callback signature' });
  }

  try {
    const payment = await prisma.payment.findFirst({
      where: { orderId },
    });

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: status === 'SUCCESS' ? 'SUCCESS' : 'FAILED',
        rawResponse: JSON.stringify(req.body),
      },
    });

    if (status === 'SUCCESS') {
      await prisma.order.update({
        where: { id: orderId },
        data: { status: 'CONFIRMED' },
      });
    }

    res.status(200).json({ message: 'Payment updated' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process callback' });
  }
}
