import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import CartSummary from '@/components/CartSummary';

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    const token = localStorage.getItem('accessToken');
    try {
      const res = await fetch('/api/cart', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();
      setCart(data.cart);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    const token = localStorage.getItem('accessToken');
    await fetch('/api/cart/update', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({ itemId, quantity }),
    });
    fetchCart();
  };

  const removeItem = async (itemId: string) => {
    const token = localStorage.getItem('accessToken');
    await fetch('/api/cart/remove', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({ itemId }),
    });
    fetchCart();
  };

  if (loading) return <div className="container mx-auto px-4 py-8">Loading...</div>;

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <button
          onClick={() => router.push('/')}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  const subtotal = cart.items.reduce((sum: number, item: any) => sum + item.priceSnapshot * item.quantity, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item: any) => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow flex gap-4">
              <div className="relative w-24 h-24 bg-gray-100 rounded">
                <Image
                  src={item.product.images[0]?.url || 'https://via.placeholder.com/100'}
                  alt={item.product.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{item.product.title}</h3>
                <p className="text-gray-600">₹{(item.priceSnapshot / 100).toFixed(2)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                    className="border rounded px-2 py-1 w-16"
                  />
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-600 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="font-bold">
                ₹{((item.priceSnapshot * item.quantity) / 100).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div>
          <CartSummary subtotal={subtotal} total={subtotal} />
          <button
            onClick={() => router.push('/checkout')}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 mt-4"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
