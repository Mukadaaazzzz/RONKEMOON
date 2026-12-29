export const config = {
  path: "/api/ronin-prices",
  method: ["GET"],
};

const jsonHeaders = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

export default async function handler(request) {
  const requestUrl = new URL(request.url);
  const addresses = [...new Set(
    (requestUrl.searchParams.get("addresses") ?? "")
      .split(",")
      .map((address) => address.trim().toLowerCase())
      .filter(Boolean),
  )];

  if (!addresses.length || addresses.length > 50 || addresses.some((address) => !/^0x[a-f0-9]{40}$/.test(address))) {
    return Response.json({ error: "Provide up to 50 valid Ronin token contract addresses." }, {
      status: 400,
      headers: jsonHeaders,
    });
  }

  try {
    const endpoint = `https://api.geckoterminal.com/api/v2/simple/networks/ronin/token_price/${addresses.join(",")}`;
    const upstream = await fetch(endpoint, { headers: { accept: "application/json" } });
    if (!upstream.ok) {
      console.error(`GeckoTerminal price lookup failed with status ${upstream.status}`);
      return Response.json({ error: "The price provider did not return current prices." }, {
        status: 502,
        headers: jsonHeaders,
      });
    }

    const data = await upstream.json();
    const tokenPrices = data?.data?.attributes?.token_prices;
    if (!tokenPrices || typeof tokenPrices !== "object") {
      console.error("GeckoTerminal price lookup returned an unexpected response.");
      return Response.json({ error: "The price provider returned an unexpected response." }, {
        status: 502,
        headers: jsonHeaders,
      });
    }

    const addressesWithoutSimplePrice = addresses
      .filter((address) => !tokenPrices[address])
      .slice(0, 10);
    await Promise.all(addressesWithoutSimplePrice.map(async (address) => {
      try {
        const detailResponse = await fetch(
          `https://api.geckoterminal.com/api/v2/networks/ronin/tokens/${address}`,
          { headers: { accept: "application/json" } },
        );
        if (!detailResponse.ok) {
          if (detailResponse.status >= 500) {
            console.error(`GeckoTerminal detail lookup failed for ${address} with status ${detailResponse.status}`);
          }
          return;
        }

        const detail = await detailResponse.json();
        const price = Number(detail?.data?.attributes?.price_usd);
        if (Number.isFinite(price) && price >= 0) tokenPrices[address] = String(price);
      } catch (error) {
        console.error(`GeckoTerminal detail lookup failed for ${address}:`, error);
      }
    }));

    return Response.json(data, {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=0, must-revalidate",
        "netlify-cdn-cache-control": "public, max-age=60, stale-while-revalidate=30, durable",
      },
    });
  } catch (error) {
    console.error("Ronin price function failed:", error);
    return Response.json({ error: "Unable to retrieve current market prices." }, {
      status: 502,
      headers: jsonHeaders,
    });
  }
}
