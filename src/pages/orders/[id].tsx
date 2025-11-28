import { GetServerSideProps } from 'next';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

interface OrderPageProps {
  orderId: string;
}

export default function OrderPage({ orderId }: OrderPageProps) {
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      router.push('/auth/login');
      return;
    }

    fetch(`/api/orders/${orderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.order) {
          setOrder(data.order);
        }
        setLoading(false);
      })
      .catch(() => {
        router.push('/auth/login');
      });
  }, [router, orderId]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading order details...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Order not found.</div>
      </div>
    );
  }
  const shippingAddress = JSON.parse(order.shippingAddress);

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="bg-white p-8 rounded-lg shadow">
        <h1 className="text-3xl font-bold mb-6">Order Confirmation</h1>
        
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded">
          <p className="text-green-800 font-semibold">
            {order.paymentMethod === 'COD' 
              ? 'Order placed successfully! Pay on delivery.' 
              : order.payment?.status === 'SUCCESS' 
                ? 'Payment successful! Your order is confirmed.' 
                : 'Order placed. Payment pending.'}
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="font-bold text-lg mb-2">Order Details</h2>
            <p className="text-sm text-gray-600">Order ID: {order.id}</p>
            <p className="text-sm text-gray-600">Status: {order.status}</p>
            <p className="text-sm text-gray-600">Payment Method: {order.paymentMethod}</p>
          </div>

          <div>
            <h2 className="font-bold text-lg mb-2">Shipping Address</h2>
            <p className="text-sm">{shippingAddress.name}</p>
            <p className="text-sm">{shippingAddress.address}</p>
            <p className="text-sm">{shippingAddress.city}, {shippingAddress.state} - {shippingAddress.pincode}</p>
            <p className="text-sm">Phone: {shippingAddress.phone}</p>
          </div>

          <div>
            <h2 className="font-bold text-lg mb-2">Order Items</h2>
            <div className="space-y-2">
              {order.items.map((item: any) => (
                <div key={item.id} className="flex justify-between border-b pb-2">
                  <span>{item.product.title} x {item.quantity}</span>
                  <span>₹{((item.price * item.quantity) / 100).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t">
              <span>Total:</span>
              <span>₹{(order.totalCents / 100).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!;
  
  return {
    props: {
      orderId: id as string,
    },
  };
};
