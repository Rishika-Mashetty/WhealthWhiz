"use client";

import React from "react";
import { LineChart, Landmark, TrendingUp, Receipt } from "lucide-react";

// --- Mock Data (replace later with API/localStorage) ---
const mfData = {
  netWorthResponse: {
    totalNetWorthValue: { currencyCode: "INR", units: "12,50,000" },
    assetValues: [
      { netWorthAttribute: "ASSET_TYPE_EPF", value: { currencyCode: "INR", units: "3,00,000" } },
      { netWorthAttribute: "ASSET_TYPE_MF", value: { currencyCode: "INR", units: "9,50,000" } },
    ],
  },
  mfSchemeAnalytics: {
    schemeAnalytics: [
      {
        schemeDetail: {
          amc: "QUANT_MONEY_MANAGERS",
          nameData: { longName: "Quant Tax Saver Fund - Direct Growth" },
          planType: "DIRECT",
          investmentType: "OPEN",
          optionType: "GROWTH",
          nav: { currencyCode: "INR", units: "230", nanos: 540000000 },
          assetClass: "EQUITY",
          isinNumber: "INF123L01234",
          categoryName: "ELSS_TAX_SAVING",
          fundhouseDefinedRiskLevel: "VERY_HIGH_RISK",
        },
        enrichedAnalytics: {
          analytics: {
            schemeDetails: {
              currentValue: { currencyCode: "INR", units: "1,50,000", nanos: 0 },
              investedValue: { currencyCode: "INR", units: "1,00,000", nanos: 0 },
              XIRR: 18.5,
              absoluteReturns: { currencyCode: "INR", units: "50,000", nanos: 0 },
              unrealisedReturns: { currencyCode: "INR", units: "50,000", nanos: 0 },
              navValue: { currencyCode: "INR", units: "230.54", nanos: 0 },
              units: 435.6,
            },
          },
        },
      },
    ],
  },
  transactions: [
    {
      isinNumber: "INF123L01234",
      folioId: "1234567890",
      externalOrderType: "BUY",
      transactionDate: "2025-01-01T23:59:59Z",
      purchasePrice: { currencyCode: "INR", units: "220", nanos: 0 },
      transactionAmount: { currencyCode: "INR", units: "10,000", nanos: 0 },
      transactionUnits: 45.45,
      transactionMode: "ONLINE",
      schemeName: "Quant Tax Saver Fund - Direct Growth",
      stampDuty: 0.1,
    },
    {
      isinNumber: "INF123L01234",
      folioId: "1234567890",
      externalOrderType: "SELL",
      transactionDate: "2025-03-15T23:59:59Z",
      purchasePrice: { currencyCode: "INR", units: "230", nanos: 0 },
      transactionAmount: { currencyCode: "INR", units: "5,000", nanos: 0 },
      transactionUnits: 21.73,
      transactionMode: "ONLINE",
      schemeName: "Quant Tax Saver Fund - Direct Growth",
      stampDuty: 0.05,
    },
  ],
};

export default function MutualFundsPage() {
  const netWorth = mfData.netWorthResponse;
  const schemes = mfData.mfSchemeAnalytics.schemeAnalytics;
  const transactions = mfData.transactions;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white p-6">
      {/* Page Title */}
      <h1 className="text-3xl font-bold flex items-center gap-2 mb-6">
        <Landmark className="text-purple-400" /> Mutual Funds Overview
      </h1>

      {/* Net Worth Overview */}
      <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 mb-8 shadow-lg">
        <h2 className="text-xl font-semibold mb-3">Net Worth Summary</h2>
        <p className="text-lg font-bold text-green-400">
          Total Net Worth: ₹{netWorth.totalNetWorthValue.units}
        </p>
        <div className="grid grid-cols-2 gap-4 mt-4">
          {netWorth.assetValues.map((a, i) => (
            <div
              key={i}
              className="bg-gray-900/60 p-4 rounded-lg border border-gray-700"
            >
              <p className="text-sm text-gray-400">{a.netWorthAttribute}</p>
              <p className="text-lg font-bold text-yellow-400">
                ₹{a.value.units}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scheme Analytics */}
      {schemes.map((s, i) => {
        const d = s.schemeDetail;
        const a = s.enrichedAnalytics.analytics.schemeDetails;
        return (
          <div
            key={i}
            className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 mb-8 shadow-lg"
          >
            <h2 className="text-xl font-semibold flex items-center gap-2 mb-3">
              <LineChart className="text-blue-400" /> {d.nameData.longName}
            </h2>
            <p className="text-gray-400 mb-2">
              {d.amc} • {d.assetClass} • {d.categoryName}
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-400">Current Value</p>
                <p className="text-lg font-bold text-green-400">
                  ₹{a.currentValue.units}
                </p>
              </div>
              <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-400">Invested Value</p>
                <p className="text-lg font-bold text-yellow-400">
                  ₹{a.investedValue.units}
                </p>
              </div>
              <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-400">Absolute Returns</p>
                <p className="text-lg font-bold text-pink-400">
                  ₹{a.absoluteReturns.units}
                </p>
              </div>
              <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-400">XIRR</p>
                <p className="text-lg font-bold text-blue-400">{a.XIRR}%</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-400">
              Risk:{" "}
              <span className="font-bold text-red-400">
                {d.fundhouseDefinedRiskLevel}
              </span>{" "}
              • NAV: ₹{d.nav.units}
            </p>
          </div>
        );
      })}

      {/* Recent Transactions */}
      <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 shadow-lg">
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
          <Receipt className="text-orange-400" /> Recent Transactions
        </h2>
        {transactions.map((t, i) => (
          <div
            key={i}
            className="p-4 mb-3 bg-gray-900/60 rounded-lg border border-gray-700"
          >
            <p className="font-semibold">{t.schemeName}</p>
            <p className="text-sm text-gray-400">
              {t.externalOrderType} • {new Date(t.transactionDate).toDateString()}
            </p>
            <p className="text-sm text-gray-400">
              Units: {t.transactionUnits} • Amount: ₹{t.transactionAmount.units}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
