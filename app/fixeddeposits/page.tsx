"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface FD {
  bank: string;
  rate: string;
  tenure: string;
  url: string;
}

export default function FixedDepositsPage() {
  const [fds, setFDs] = useState<FD[]>([]);

  useEffect(() => {
    fetch("/api/fixeddeposits")
      .then((res) => res.json())
      .then((data) => setFDs(data));
  }, []);

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-6">🏦 Fixed Deposits</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fds.map((fd, idx) => (
          <Link key={idx} href={fd.url} target="_blank">
            <div className="p-4 rounded-2xl bg-slate-800 shadow-md hover:shadow-lg cursor-pointer transition">
              <h2 className="text-lg font-semibold">{fd.bank}</h2>
              <p>💰 Interest Rate: {fd.rate}</p>
              <p>⏳ Tenure: {fd.tenure}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
