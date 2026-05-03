export async function GET() {
  try {
    const data = {
      status: "Shipped",
      tracking: "FEDEX123",
      carrier: "FedEx",
      order_id: "12345",
    };

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Could not fetch order details" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
