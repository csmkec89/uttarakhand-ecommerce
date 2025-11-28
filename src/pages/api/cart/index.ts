import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';
import { v4 as uuidv4 } from 'uuid';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const user = getUserFromRequest(req);
  const sessionId = req.cookies.sessionId || uuidv4();

  try {
    let cart = await prisma.cart.findFirst({
      where: user ? { userId: user.userId } : { sessionId },
      include: { items: { include: { product: { include: { images: true } } } } },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId: user?.userId, sessionId: user ? undefined : sessionId },
        include: { items: { include: { product: { include: { images: true } } } } },
      });
    }

    res.setHeader('Set-Cookie', `sessionId=${sessionId}; Path=/; HttpOnly; SameSite=Strict`);
    res.status(200).json({ cart });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
}
