"use client";

import { useEffect, useState } from "react";

type PortfolioAsset = {
  address?: string;
  walletLabel?: string;
  symbol: string;
  quantity: number;
  usd: number | null;
  network: string;
};

type WalletSnapshot = {
  label: string;
  address: string;
  ron: number;
};

type GeckoTerminalResponse = {
  data?: {
    attributes?: {
      token_prices?: Record<string, string>;
    };
  };
};

type Props = {
  assets: PortfolioAsset[];
  wallets: WalletSnapshot[];
};

export default function LiveHoldingsAssets({ assets, wallets }: Props) {
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [priceStatus, setPriceStatus] = useState<"loading" | "live" | "error" | "local">("loading");
  const [hasLivePrices, setHasLivePrices] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    if (process.env.NODE_ENV === "development" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      setPriceStatus("local");
      return;
    }

    let active = true;
    let refreshing = false;

    async function refreshPrices() {
      if (refreshing) return;
      const addresses = [...new Set(
        assets
          .map((asset) => asset.address?.toLowerCase())
          .filter((address): address is string => Boolean(address)),
      )];

      if (!addresses.length) {
        setPrices({});
        setHasLivePrices(true);
        setLastUpdated(Date.now());
        setPriceStatus("live");
        return;
      }

      refreshing = true;
      setPriceStatus("loading");
      try {
        const query = new URLSearchParams({ addresses: addresses.join(",") });
        const response = await fetch(`/api/ronin-prices?${query}`, { headers: { accept: "application/json" } });
        if (!response.ok) throw new Error(`GeckoTerminal returned ${response.status}`);

        const result = await response.json() as GeckoTerminalResponse;
        const tokenPrices = result.data?.attributes?.token_prices;
        if (!tokenPrices) throw new Error("GeckoTerminal response did not include token prices");
        const nextPrices: Record<string, number> = {};
        for (const [address, rawPrice] of Object.entries(tokenPrices)) {
          const price = Number(rawPrice);
          if (Number.isFinite(price) && price >= 0) nextPrices[address.toLowerCase()] = price;
        }

        if (!active) return;
        setPrices(nextPrices);
        setHasLivePrices(true);
        setLastUpdated(Date.now());
        setPriceStatus("live");
      } catch (error) {
        console.error("Failed to refresh Ronin token prices:", error);
        if (active) setPriceStatus("error");
      } finally {
        refreshing = false;
      }
    }

    void refreshPrices();
    const interval = window.setInterval(() => void refreshPrices(), 60_000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [assets, refreshCount]);

  const currentAssets = assets
    .map((asset) => {
      if (!hasLivePrices) return asset;
      const price = asset.address ? prices[asset.address.toLowerCase()] : undefined;
      return { ...asset, usd: price === undefined ? null : asset.quantity * price };
    })
    .filter((asset) => asset.quantity > 0 && (
      asset.symbol === "RONKEMOON" || (asset.usd !== null && asset.usd >= 1)
    ))
    .sort((a, b) => a.symbol === "RONKEMOON" ? -1 : b.symbol === "RONKEMOON" ? 1 : a.symbol.localeCompare(b.symbol));

  const statusMessage = priceStatus === "local"
    ? "Local preview: showing the page's current price snapshot. Live refresh is available after Netlify deployment."
    : priceStatus === "loading"
      ? "Checking GeckoTerminal for current prices..."
      : priceStatus === "error"
        ? hasLivePrices
          ? "Refresh failed; showing the last successful prices."
          : "Refresh failed; showing prices from the last site build."
        : `Price request completed at ${new Date(lastUpdated ?? Date.now()).toLocaleTimeString()}. Checks again in about 60 seconds while this page is open.`;

  const formatQuantity = (quantity: number) => {
    if (quantity >= 1000) return quantity.toLocaleString("en-US", { maximumFractionDigits: 4 });
    if (quantity >= 1) return quantity.toLocaleString("en-US", { maximumFractionDigits: 6 });
    return quantity.toLocaleString("en-US", { maximumFractionDigits: 8 });
  };

  return (
    <>
      <div className="balance-card">
        <span className="eyebrow">TOTAL TRACKED ASSETS</span>
        <strong>{currentAssets.length} assets</strong>
        <p>Other assets without a confirmed market price or valued below $1 are hidden. $RONKEMOON is shown whenever held.</p>
      </div>
      <p className={`holdings-price-status holdings-price-${priceStatus}`} role="status" aria-live="polite">
        <i className="status-dot" aria-hidden="true" />
        <span>{statusMessage}</span>
        {priceStatus !== "local" ? (
          <button type="button" onClick={() => setRefreshCount((count) => count + 1)} disabled={priceStatus === "loading"}>
            REFRESH PRICES
          </button>
        ) : null}
      </p>
      <div className="metrics wallet-streams">
        {wallets.map((wallet) => (
          <article key={wallet.address}>
            <p className="eyebrow">{wallet.label}</p>
            <strong>{wallet.ron.toFixed(4)} RON</strong>
            <p>Quantity snapshot from the last site build</p>
          </article>
        ))}
      </div>
      <div className="wallet-grid">
        {wallets.map((wallet) => {
          const walletAssets = currentAssets.filter((asset) => asset.walletLabel === wallet.label);
          return (
            <article className="wallet-panel" key={wallet.address}>
              <div className="wallet-panel-head">
                <div>
                  <span className="eyebrow">SEPARATE WALLET STREAM</span>
                  <h3>{wallet.label}</h3>
                </div>
                <strong>{wallet.ron.toFixed(4)} RON</strong>
              </div>
              <p className="wallet-panel-meta">{walletAssets.length} priced assets | quantities from the last site build</p>
              <div className="wallet-assets">
                {walletAssets.length ? walletAssets.map((asset) => (
                  <div className="wallet-asset" key={`${asset.address}-${asset.symbol}`}>
                    <div><strong>{asset.symbol === "RONKEMOON" ? "$RONKEMOON" : asset.symbol}</strong><span>{asset.network}</span></div>
                    <div className="wallet-asset-value">
                      <strong>{formatQuantity(asset.quantity)}</strong>
                      <span>{asset.usd === null ? "No market price" : `$${asset.usd.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}</span>
                    </div>
                  </div>
                )) : <p>No configured assets with a confirmed market value of at least $1.</p>}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
