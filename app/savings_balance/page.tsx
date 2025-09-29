"use client";

import React, { useEffect, useState } from "react";
import { Wallet, Landmark, PiggyBank } from "lucide-react";

export default function SavingsBalancePage() {
  const [accounts, setAccounts] = useState<any[]>([]);
  const [netWorth, setNetWorth] = useState<any>(null);

  useEffect(() => {
    // Get mcpData from localStorage
    const rawData = localStorage.getItem("mcpData");
    if (!rawData) return;

    try {
      const parsed = JSON.parse(rawData);

      // Extract net worth
      const netWorthData = parsed?.fetch_net_worth?.netWorthResponse;
      setNetWorth(netWorthData);

      // Extract account details
      const accountMap =
        parsed?.fetch_net_worth?.accountDetailsBulkResponse?.accountDetailsMap || {};
      const accountList = Object.values(accountMap);
      setAccounts(accountList);
    } catch (err) {
      console.error("Error parsing mcpData", err);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white p-6">
      <h1 className="text-3xl font-bold flex items-center gap-2 mb-6">
        <Wallet className="text-green-400" /> Savings Account Details
      </h1>

      {/* Net Worth Section */}
      {netWorth && (
        <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 shadow-lg mb-8">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-2">
            <Landmark className="text-yellow-400" /> Net Worth
          </h2>
          <p className="text-lg font-bold text-green-400">
            {netWorth.totalNetWorthValue.currencyCode} ₹
            {netWorth.totalNetWorthValue.units}
          </p>
        </div>
      )}

      {/* Accounts */}
      {accounts.map((acc: any, i: number) => {
        const details = acc.accountDetails;
        const summary = acc.depositSummary || acc.equitySummary;

        return (
          <div
            key={i}
            className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 shadow-lg mb-8"
          >
            {/* Account Meta */}
            <div className="mb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <PiggyBank className="text-pink-400" />
                {details?.fipMeta?.displayName || details?.fipMeta?.name}
              </h2>
              <p className="text-gray-300">
                {details?.accountType?.depositAccountType?.replace(
                  "DEPOSIT_ACCOUNT_TYPE_",
                  ""
                )}{" "}
                • {details?.maskedAccountNumber}
              </p>
              <p className="text-sm text-gray-400">IFSC: {details?.ifscCode}</p>
            </div>

            {/* Balance Summary */}
            {summary && (
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                  <p className="text-sm text-gray-400">Current Balance</p>
                  <p className="text-lg font-bold text-green-400">
                    ₹{summary?.currentBalance?.units}
                  </p>
                </div>
                <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                  <p className="text-sm text-gray-400">Last Updated</p>
                  <p className="text-lg font-bold text-blue-400">
                    {summary?.balanceDate
                      ? new Date(summary.balanceDate).toLocaleDateString()
                      : "N/A"}
                  </p>
                </div>
                <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                  <p className="text-sm text-gray-400">Branch</p>
                  <p className="text-lg font-bold text-yellow-400">
                    {summary?.branch || "N/A"}
                  </p>
                </div>
                <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                  <p className="text-sm text-gray-400">Status</p>
                  <p className="text-lg font-bold text-pink-400">
                    {summary?.depositAccountStatus?.replace(
                      "DEPOSIT_ACCOUNT_STATUS_",
                      ""
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
