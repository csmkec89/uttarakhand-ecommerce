import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@uttarakhand.com',
      phone: '+91-9876543210',
      passwordHash: hashedPassword,
      role: 'admin',
    },
  });

  const customers = await Promise.all([
    prisma.user.create({
      data: {
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        phone: '+91-9876543211',
        passwordHash: hashedPassword,
      },
    }),
    prisma.user.create({
      data: {
        name: 'Priya Sharma',
        email: 'priya@example.com',
        phone: '+91-9876543212',
        passwordHash: hashedPassword,
      },
    }),
    prisma.user.create({
      data: {
        name: 'Amit Singh',
        email: 'amit@example.com',
        phone: '+91-9876543213',
        passwordHash: hashedPassword,
      },
    }),
  ]);

  console.log('✅ Users created');

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({ data: { name: 'Traditional Apparel', slug: 'traditional-apparel' } }),
    prisma.category.create({ data: { name: 'Handicrafts', slug: 'handicrafts' } }),
    prisma.category.create({ data: { name: 'Ghee & Dairy', slug: 'ghee-dairy' } }),
    prisma.category.create({ data: { name: 'Honey', slug: 'honey' } }),
    prisma.category.create({ data: { name: 'Spices', slug: 'spices' } }),
    prisma.category.create({ data: { name: 'Accessories', slug: 'accessories' } }),
  ]);

  console.log('✅ Categories created');

  // Create suppliers
  const suppliers = await Promise.all([
    prisma.supplier.create({
      data: {
        name: 'Himalayan Crafts Co.',
        phone: '+91-9876543220',
        email: 'contact@himalayancraft.com',
        address: JSON.stringify({ city: 'Dehradun', state: 'Uttarakhand' }),
      },
    }),
    prisma.supplier.create({
      data: {
        name: 'Mountain Dairy Farms',
        phone: '+91-9876543221',
        email: 'info@mountaindairy.com',
        address: JSON.stringify({ city: 'Nainital', state: 'Uttarakhand' }),
      },
    }),
    prisma.supplier.create({
      data: {
        name: 'Uttarakhand Spice House',
        phone: '+91-9876543222',
        email: 'sales@ukspices.com',
        address: JSON.stringify({ city: 'Haridwar', state: 'Uttarakhand' }),
      },
    }),
  ]);

  console.log('✅ Suppliers created');

  // Create products
  const products = [
    // Traditional Apparel
    { title: 'Handwoven Pashmina Shawl', category: 0, supplier: 0, price: 4500, stock: 15, desc: 'Authentic handwoven Pashmina shawl from the Himalayas', featured: true },
    { title: 'Traditional Kumaoni Cap', category: 0, supplier: 0, price: 350, stock: 50, desc: 'Traditional woolen cap worn in Kumaon region', featured: false },
    { title: 'Garhwali Pichora (Stole)', category: 0, supplier: 0, price: 1200, stock: 30, desc: 'Traditional Garhwali stole with intricate designs', featured: false },
    
    // Handicrafts
    { title: 'Wooden Carved Jewelry Box', category: 1, supplier: 0, price: 850, stock: 25, desc: 'Handcrafted wooden jewelry box with traditional carvings', featured: true },
    { title: 'Copper Water Bottle', category: 1, supplier: 0, price: 650, stock: 40, desc: 'Pure copper water bottle with health benefits', featured: false },
    { title: 'Bamboo Basket Set', category: 1, supplier: 0, price: 450, stock: 35, desc: 'Set of 3 handmade bamboo baskets', featured: false },
    
    // Ghee & Dairy
    { title: 'Pure Desi Cow Ghee (1kg)', category: 2, supplier: 1, price: 1800, stock: 100, desc: 'Pure A2 cow ghee from mountain-fed cows', featured: true },
    { title: 'Buffalo Ghee (500g)', category: 2, supplier: 1, price: 900, stock: 80, desc: 'Rich and aromatic buffalo ghee', featured: false },
    { title: 'Paneer (Fresh 500g)', category: 2, supplier: 1, price: 250, stock: 60, desc: 'Fresh cottage cheese made daily', featured: false },
    
    // Honey
    { title: 'Wild Forest Honey (500g)', category: 3, supplier: 1, price: 550, stock: 70, desc: 'Raw unprocessed honey from Himalayan forests', featured: true },
    { title: 'Multiflora Honey (1kg)', category: 3, supplier: 1, price: 900, stock: 50, desc: 'Pure multiflora honey with natural enzymes', featured: false },
    { title: 'Organic White Honey (250g)', category: 3, supplier: 1, price: 450, stock: 40, desc: 'Rare white honey from high altitude flowers', featured: false },
    
    // Spices
    { title: 'Himalayan Red Chilli Powder (200g)', category: 4, supplier: 2, price: 180, stock: 120, desc: 'Organic red chilli powder with authentic flavor', featured: false },
    { title: 'Pahadi Garam Masala (100g)', category: 4, supplier: 2, price: 150, stock: 100, desc: 'Traditional hill spice blend', featured: true },
    { title: 'Turmeric Powder (500g)', category: 4, supplier: 2, price: 280, stock: 90, desc: 'Pure organic turmeric from mountain farms', featured: false },
    
    // Accessories
    { title: 'Jute Shopping Bag', category: 5, supplier: 0, price: 250, stock: 80, desc: 'Eco-friendly jute bag with traditional prints', featured: false },
    { title: 'Woolen Socks (Pair)', category: 5, supplier: 0, price: 180, stock: 150, desc: 'Warm woolen socks for cold weather', featured: false },
    { title: 'Handmade Leather Wallet', category: 5, supplier: 0, price: 750, stock: 45, desc: 'Genuine leather wallet with traditional embossing', featured: true },
  ];

  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const product = await prisma.product.create({
      data: {
        title: p.title,
        slug: p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        description: p.desc,
        priceCents: p.price * 100,
        stock: p.stock,
        featured: p.featured,
        categoryId: categories[p.category].id,
        supplierId: suppliers[p.supplier].id,
      },
    });

    // Add product images
    await prisma.productImage.create({
      data: {
        productId: product.id,
        url: `https://via.placeholder.com/600x600.png?text=${encodeURIComponent(p.title)}`,
        alt: p.title,
        position: 0,
      },
    });
  }

  console.log('✅ Products created');
  console.log('🎉 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
