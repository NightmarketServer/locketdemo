export default {
  async fetch(request) {
    if (request.method === "POST") {
      const body = await request.json();
      const username = body.username || "unknown";

      const fakeResponse = {
        subscriber: {
          subscriptions: {
            "locket.premium": {
              is_sandbox: false,
              ownership_type: "PURCHASED",
              period_type: "normal",
              expires_date: "2099-12-31T23:59:59Z",
              purchase_date: "2025-09-02T00:00:00Z",
              store: "app_store"
            }
          },
          entitlements: {
            Gold: {
              product_identifier: "locket.premium",
              expires_date: "2099-12-31T23:59:59Z",
              purchase_date: "2025-09-02T00:00:00Z"
            }
          }
        },
        Attention: `Fake Gold for ${username} (local-only)`
      };

      return new Response(JSON.stringify(fakeResponse), {
        headers: { "Content-Type": "application/json" }
      });
    }

    return new Response("Send POST with {username}", { status: 400 });
  }
}
