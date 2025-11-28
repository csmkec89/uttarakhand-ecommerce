import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';
import { v4 as uuidv4 } from 'uuid';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { productId, quantity = 1 } = req.body;
  const user = getUserFromRequest(req);
  const sessionId = req.cookies.sessionId || uuidv4();

  try {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    let cart = await prisma.cart.findFirst({
      where: user ? { userId: user.userId } : { sessionId },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId: user?.userId, sessionId: user ? undefined : sessionId },
      });
    }

    const existingItem = await prisma.cartItem.findFirst({
      where: { cartId: cart.id, productId },
    });

    if (existingItem) {
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          quantity,
          priceSnapshot: product.priceCents,
        },
      });
    }

    res.setHeader('Set-Cookie', `sessionId=${sessionId}; Path=/; HttpOnly; SameSite=Strict`);
    res.status(200).json({ message: 'Added to cart' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add to cart' });
  }
}
