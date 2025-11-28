import http from 'http';

const PORT = 5001;

const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'GET' && req.url?.startsWith('/mock-upi/pay')) {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const paymentId = url.searchParams.get('paymentId');
    const orderId = url.searchParams.get('orderId');
    const amount = url.searchParams.get('amount');

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <!DOCTYPE html>
      <html>
      <head><title>Mock UPI Payment</title></head>
      <body style="font-family: Arial; padding: 40px; text-align: center;">
        <h1>Mock UPI Payment Gateway</h1>
        <p>Payment ID: ${paymentId}</p>
        <p>Order ID: ${orderId}</p>
        <p>Amount: ₹${amount}</p>
        <button onclick="simulatePayment(true)" style="padding: 10px 20px; margin: 10px; background: green; color: white; border: none; cursor: pointer;">
          Simulate Success
        </button>
        <button onclick="simulatePayment(false)" style="padding: 10px 20px; margin: 10px; background: red; color: white; border: none; cursor: pointer;">
          Simulate Failure
        </button>
        <script>
          async function simulatePayment(success) {
            const res = await fetch('http://localhost:9000/api/payments/mock-upi-validate', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                paymentId: '${paymentId}',
                orderId: '${orderId}',
                success
              })
            });
            if (res.ok) {
              alert(success ? 'Payment successful!' : 'Payment failed!');
              window.location.href = 'http://localhost:9000/orders/${orderId}';
            }
          }
        </script>
      </body>
      </html>
    `);
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(PORT, () => {
  console.log(`🚀 Mock UPI server running on http://localhost:${PORT}`);
});
