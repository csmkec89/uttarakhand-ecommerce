import { GetServerSideProps } from 'next';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface HomeProps {
  categories: any[];
  products: any[];
  selectedCategory?: any;
}

export default function Home({ categories, products, selectedCategory }: HomeProps) {
  const router = useRouter();
  const { category } = router.query;

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to Uttarakhand Local Products</h1>
        <p className="text-lg text-gray-600">
          Discover authentic products from the heart of the Himalayas
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Link
            href="/"
            className={`bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow text-center ${
              !category ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            <h3 className="font-semibold">All Products</h3>
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/?category=${cat.slug}`}
              className={`bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow text-center ${
                category === cat.slug ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <h3 className="font-semibold">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">
          {selectedCategory ? `${selectedCategory.name} Products` : 'Featured Products'}
        </h2>
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">
            No products found in this category.
          </p>
        )}
      </section>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { category } = context.query;
  
  try {
    const categories = await prisma.category.findMany();
    
    let products;
    let selectedCategory = null;
    
    if (category) {
      // Filter by category
      selectedCategory = await prisma.category.findUnique({
        where: { slug: category as string },
      });
      
      products = await prisma.product.findMany({
        where: { category: { slug: category as string } },
        include: { images: true, category: true },
        take: 20,
      });
    } else {
      // Show featured products when no category is selected
      products = await prisma.product.findMany({
        where: { featured: true },
        include: { images: true, category: true },
        take: 8,
      });
    }

    return {
      props: {
        categories: JSON.parse(JSON.stringify(categories)),
        products: JSON.parse(JSON.stringify(products)),
        selectedCategory: selectedCategory ? JSON.parse(JSON.stringify(selectedCategory)) : null,
      },
    };
  } catch (error) {
    console.error('Database connection error:', error);
    // Return mock data if database is not connected
    const mockCategories = [
      { id: '1', name: 'Organic Honey', slug: 'honey' },
      { id: '2', name: 'Herbal Tea', slug: 'tea' },
      { id: '3', name: 'Handmade Crafts', slug: 'crafts' },
    ];
    const mockProducts = [
      {
        id: '1',
        title: 'Pure Himalayan Honey',
        slug: 'himalayan-honey',
        priceCents: 50000,
        images: [{ url: 'https://via.placeholder.com/300x200?text=Honey', alt: 'Honey' }],
        category: mockCategories[0],
      },
      {
        id: '2',
        title: 'Organic Green Tea',
        slug: 'green-tea',
        priceCents: 25000,
        images: [{ url: 'https://via.placeholder.com/300x200?text=Tea', alt: 'Tea' }],
        category: mockCategories[1],
      },
    ];
    return {
      props: {
        categories: mockCategories,
        products: mockProducts,
        selectedCategory: null,
      },
    };
  }
};
