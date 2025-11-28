interface CartSummaryProps {
  subtotal: number;
  shipping?: number;
  total: number;
}

export default function CartSummary({ subtotal, shipping = 0, total }: CartSummaryProps) {
  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Order Summary</h2>
      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>₹{(subtotal / 100).toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping:</span>
          <span>{shipping === 0 ? 'FREE' : `₹${(shipping / 100).toFixed(2)}`}</span>
        </div>
        <div className="border-t pt-2 flex justify-between font-bold text-lg">
          <span>Total:</span>
          <span>₹{(total / 100).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
