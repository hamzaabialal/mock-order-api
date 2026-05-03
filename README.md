# Order API

Mock order status API built with Next.js (App Router), deployable to Vercel free tier.

## Endpoint

`GET /api/order`

Returns:

```json
{
  "status": "Shipped",
  "tracking": "FEDEX123",
  "carrier": "FedEx",
  "order_id": "12345"
}
```

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000/api/order
