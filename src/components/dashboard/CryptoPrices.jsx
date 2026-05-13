import { useEffect, useState } from "react";
import { fetchCryptoData } from "../../services/cryptoApi";

export default function CryptoPrices() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadData() {
    const data = await fetchCryptoData();

    setCoins(data);
    setLoading(false);
  }

  useEffect(() => {
    loadData();

    const interval = setInterval(() => {
      loadData();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-slate-800 p-6 rounded-2xl">
        Loading crypto data...
      </div>
    );
  }

  return (
    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
      <h2 className="text-xl font-bold mb-6">
        Live Crypto Prices
      </h2>

      <div className="space-y-4">
        {coins.map((coin) => (
          <div
            key={coin.id}
            className="flex justify-between items-center bg-slate-700 p-4 rounded-xl"
          >
            <div className="flex items-center gap-3">
              <img
                src={coin.image}
                alt={coin.name}
                className="w-8 h-8"
              />

              <div>
                <p className="font-semibold">
                  {coin.name}
                </p>

                <p className="text-sm text-slate-400 uppercase">
                  {coin.symbol}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="font-bold">
                ${coin.current_price.toLocaleString()}
              </p>

              <p
                className={`text-sm ${
                  coin.price_change_percentage_24h > 0
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {coin.price_change_percentage_24h.toFixed(2)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}