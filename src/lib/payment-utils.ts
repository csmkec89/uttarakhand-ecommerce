import { v4 as uuidv4 } from 'uuid';

export interface UPIPaymentRequest {
  orderId: string;
  amount: number;
  currency: string;
  merchantVPA: string;
  callbackUrl: string;
}

export interface UPIPaymentResponse {
  paymentId: string;
  qrCode?: string;
  paymentLink?: string;
  status: string;
}

export async function initiateUPIPayment(request: UPIPaymentRequest): Promise<UPIPaymentResponse> {
  const isSandbox = process.env.UPI_SANDBOX === 'true';
  
  if (isSandbox) {
    // Mock UPI payment for local testing
    const paymentId = `MOCK_${uuidv4()}`;
    return {
      paymentId,
      qrCode: `upi://pay?pa=${request.merchantVPA}&pn=Uttarakhand+Local+Products&am=${request.amount}&cu=${request.currency}&tn=Order+${request.orderId}`,
      paymentLink: `http://localhost:5001/mock-upi/pay?paymentId=${paymentId}&orderId=${request.orderId}&amount=${request.amount}`,
      status: 'INITIATED',
    };
  }

  // Production: Replace with actual UPI provider API call
  // Example for Razorpay/Paytm/PhonePe integration:
  // const response = await fetch('https://api.provider.com/upi/create', {
  //   method: 'POST',
  //   headers: {
  //     'Authorization': `Bearer ${process.env.UPI_API_KEY}`,
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({
  //     merchant_id: process.env.UPI_MERCHANT_ID,
  //     order_id: request.orderId,
  //     amount: request.amount,
  //     currency: request.currency,
  //     callback_url: request.callbackUrl,
  //   }),
  // });
  // return await response.json();

  throw new Error('UPI provider not configured. Set UPI_SANDBOX=false and configure provider credentials.');
}

export function validateUPICallback(data: any): boolean {
  // In production, validate signature/hash from provider
  // Example: verify HMAC signature with provider secret
  return true;
}
