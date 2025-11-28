import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { paymentId, orderId, success = true } = req.body;

  try {
    const callbackUrl = process.env.UPI_CALLBACK_URL || 'http://localhost:3000/api/payments/upi-callback';

    await fetch(callbackUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId,
        paymentId,
        status: success ? 'SUCCESS' : 'FAILED',
        signature: 'mock_signature',
      }),
    });

    res.status(200).json({ message: 'Payment validated', status: success ? 'SUCCESS' : 'FAILED' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to validate payment' });
  }
}
