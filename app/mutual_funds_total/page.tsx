"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type MutualFund = {
  schemeCode: string;
  name: string;
  nav: number;
  date: string;
  url: string;
};

export default function MutualFundsPage() {
  const [funds, setFunds] = useState<MutualFund[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFunds = async () => {
      try {
        const res = await fetch("/api/mutualfunds");
        const data = await res.json();
        setFunds(data);
      } catch (error) {
        console.error("Error fetching mutual funds:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFunds();
  }, []);

  if (loading) {
    return <div className="p-6 text-lg">Loading mutual funds...</div>;
  }

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold mb-4">📊 Mutual Funds</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {funds.map((fund) => (
          <Link key={fund.schemeCode} href={fund.url} target="_blank">
            <div className="border rounded-xl p-4 shadow-md hover:shadow-lg transition bg-white dark:bg-gray-800 cursor-pointer">
              <h2 className="text-lg font-semibold">{fund.name}</h2>
              <p className="text-base">₹ {fund.nav.toFixed(2)}</p>
              <p className="text-sm text-gray-400">As of {fund.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
