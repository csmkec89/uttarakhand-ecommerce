import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { category, featured, page = '1', limit = '20' } = req.query;

  try {
    const where: any = {};
    if (category) where.category = { slug: category };
    if (featured === 'true') where.featured = true;

    const products = await prisma.product.findMany({
      where,
      include: { images: true, category: true },
      skip: (parseInt(page as string) - 1) * parseInt(limit as string),
      take: parseInt(limit as string),
    });

    res.status(200).json({ products });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
}
