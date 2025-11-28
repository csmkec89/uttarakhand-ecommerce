import Link from 'next/link';
import Image from 'next/image';

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    slug: string;
    priceCents: number;
    images: { url: string; alt?: string }[];
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.images[0]?.url || 'https://via.placeholder.com/300';
  const price = (product.priceCents / 100).toFixed(2);

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white">
        <div className="relative h-48 bg-gray-100">
          <Image
            src={imageUrl}
            alt={product.images[0]?.alt || product.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 truncate">{product.title}</h3>
          <p className="text-xl font-bold text-blue-600">₹{price}</p>
        </div>
      </div>
    </Link>
  );
}
