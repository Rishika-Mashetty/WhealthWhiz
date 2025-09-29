"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Stock = {
  symbol: string;
  price: number;
  change: number;
  url: string;
};

type StocksResponse = {
  nifty: Stock[];
  banknifty: Stock[];
  sensex: Stock[];
};

export default function StocksPage() {
  const [stocks, setStocks] = useState<StocksResponse>({
    nifty: [],
    banknifty: [],
    sensex: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const res = await fetch("/api/stocks");
        const data = await res.json();
        setStocks(data);
      } catch (error) {
        console.error("Error fetching stocks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStocks();
  }, []);

  if (loading) {
    return <div className="p-6 text-lg">Loading stocks...</div>;
  }

  const renderStocks = (stocks: Stock[]) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {stocks.map((stock) => (
        <Link key={stock.symbol} href={stock.url} target="_blank">
          <div className="border rounded-xl p-4 shadow-md hover:shadow-lg transition bg-white dark:bg-gray-800 cursor-pointer">
            <h2 className="text-lg font-semibold">{stock.symbol}</h2>
            <p className="text-base">₹ {stock.price.toFixed(2)}</p>
            <p
              className={`font-medium ${
                stock.change >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {stock.change >= 0 ? "+" : ""}
              {stock.change.toFixed(2)}%
            </p>
          </div>
        </Link>
      ))}
    </div>
  );

  return (
    <div className="p-6 space-y-10">
      <section>
        <h1 className="text-2xl font-bold mb-4">📈 NIFTY 50</h1>
        {renderStocks(stocks.nifty)}
      </section>

      <section>
        <h1 className="text-2xl font-bold mb-4">🏦 Bank NIFTY</h1>
        {renderStocks(stocks.banknifty)}
      </section>

      <section>
        <h1 className="text-2xl font-bold mb-4">📊 Sensex 30</h1>
        {renderStocks(stocks.sensex)}
      </section>
    </div>
  );
}
