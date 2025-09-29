"use client";

import React from "react";
import { Briefcase, Landmark, Users } from "lucide-react";

// --- Mock Data (replace with localStorage fetch or API) ---
const pfData = {
  uanAccounts: [
    {
      rawDetails: {
        est_details: [
          {
            est_name: "Infosys Ltd",
            member_id: "RJRAJ12345690000012345",
            office: "(RO) JAIPUR",
            doj_epf: "2020-01-01",
            doe_epf: "2025-01-01",
            doe_eps: "2025-01-01",
            pf_balance: {
              is_pf_full_withdrawn: false,
              employee_share: { debit: "20000", credit: "25000" },
              employer_share: { debit: "10000", credit: "15000" },
            },
          },
          {
            est_name: "TCS Pvt Ltd",
            member_id: "MH12345670000056789",
            office: "(RO) MUMBAI",
            doj_epf: "2018-05-15",
            doe_epf: "2019-12-31",
            doe_eps: "2019-12-31",
            pf_balance: {
              is_pf_full_withdrawn: true,
              employee_share: { debit: "50000", credit: "60000" },
              employer_share: { debit: "25000", credit: "30000" },
            },
          },
        ],
        overall_pf_balance: {
          pension_balance: "45000",
          current_pf_balance: "120000",
          employee_share_total: {
            debit: "70000",
            credit: "85000",
            balance: "15000",
          },
          employer_share_total: {
            debit: "35000",
            credit: "45000",
            balance: "10000",
          },
        },
      },
    },
  ],
};

export default function PfBalancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white p-6">
      <h1 className="text-3xl font-bold flex items-center gap-2 mb-6">
        <Landmark className="text-purple-400" /> Provident Fund (EPF) Details
      </h1>

      {pfData.uanAccounts.map((acc, i) => {
        const estDetails = acc?.rawDetails?.est_details || [];
        const overall = acc?.rawDetails?.overall_pf_balance;

        return (
          <div
            key={i}
            className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 shadow-lg mb-8"
          >
            {/* Employer-wise PF Accounts */}
            {estDetails.map((est, idx) => (
              <div
                key={idx}
                className="mb-6 p-4 bg-gray-900/50 rounded-xl border border-gray-700"
              >
                <h2 className="text-xl font-semibold flex items-center gap-2 mb-2">
                  <Briefcase className="text-blue-400" /> {est.est_name}
                </h2>
                <p className="text-gray-300">Member ID: {est.member_id}</p>
                <p className="text-sm text-gray-400">
                  Office: {est.office} • DOJ: {est.doj_epf}
                </p>
                <p className="text-sm text-gray-400">
                  DOE-EPF: {est.doe_epf} • DOE-EPS: {est.doe_eps}
                </p>

                {/* PF Balance */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <p className="text-sm text-gray-400">Employee Share</p>
                    <p className="text-lg font-bold text-green-400">
                      Debit: {est.pf_balance?.employee_share?.debit} | Credit:{" "}
                      {est.pf_balance?.employee_share?.credit}
                    </p>
                  </div>
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <p className="text-sm text-gray-400">Employer Share</p>
                    <p className="text-lg font-bold text-yellow-400">
                      Debit: {est.pf_balance?.employer_share?.debit} | Credit:{" "}
                      {est.pf_balance?.employer_share?.credit}
                    </p>
                  </div>
                </div>

                {/* Withdrawn Status */}
                <p className="text-xs text-gray-500 mt-2">
                  Status:{" "}
                  {est.pf_balance?.is_pf_full_withdrawn
                    ? "PF Fully Withdrawn"
                    : "Active"}
                </p>
              </div>
            ))}

            {/* Overall PF Balance */}
            {overall && (
              <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-700">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
                  <Users className="text-pink-400" /> Overall PF Balance
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <p className="text-sm text-gray-400">Pension Balance</p>
                    <p className="text-lg font-bold text-green-400">
                      ₹{overall.pension_balance}
                    </p>
                  </div>
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <p className="text-sm text-gray-400">Current PF Balance</p>
                    <p className="text-lg font-bold text-blue-400">
                      ₹{overall.current_pf_balance}
                    </p>
                  </div>
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <p className="text-sm text-gray-400">Employee Total</p>
                    <p className="text-lg font-bold text-yellow-400">
                      ₹{overall.employee_share_total?.balance}
                    </p>
                  </div>
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <p className="text-sm text-gray-400">Employer Total</p>
                    <p className="text-lg font-bold text-pink-400">
                      ₹{overall.employer_share_total?.balance}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
