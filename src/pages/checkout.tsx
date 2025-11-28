import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import CheckoutForm from '@/components/CheckoutForm';
import CartSummary from '@/components/CartSummary';

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    const token = localStorage.getItem('accessToken');
    const res = await fetch('/api/cart', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    const data = await res.json();
    setCart(data.cart);
  };

  const handleCheckout = async (formData: any) => {
    setLoading(true);
    const token = localStorage.getItem('accessToken');

    if (!token) {
      alert('Please login to continue');
      router.push('/auth/login');
      return;
    }

    try {
      const res = await fetch('/api/checkout/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        if (formData.paymentMethod === 'UPI' && data.paymentLink) {
          window.location.href = data.paymentLink;
        } else {
          router.push(`/orders/${data.orderId}`);
        }
      } else {
        alert(data.error || 'Checkout failed');
      }
    } catch (error) {
      alert('Error during checkout');
    } finally {
      setLoading(false);
    }
  };

  if (!cart) return <div className="container mx-auto px-4 py-8">Loading...</div>;

  const subtotal = cart.items.reduce((sum: number, item: any) => sum + item.priceSnapshot * item.quantity, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
            <CheckoutForm onSubmit={handleCheckout} loading={loading} />
          </div>
        </div>

        <div>
          <CartSummary subtotal={subtotal} total={subtotal} />
          <div className="mt-4 bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold mb-2">Order Items ({cart.items.length})</h3>
            {cart.items.map((item: any) => (
              <div key={item.id} className="text-sm py-2 border-b">
                {item.product.title} x {item.quantity}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
