import { NextResponse } from "next/server";

export async function GET() {
  try {
    const fds = [
      {
        bank: "State Bank of India (SBI)",
        rate: "3.50% - 7.10%",
        tenure: "7 days – 10 years",
        url: "https://sbi.co.in/web/personal-banking/investments-deposits/deposits/fixed-deposits",
      },
      {
        bank: "HDFC Bank",
        rate: "3.00% - 7.20%",
        tenure: "7 days – 10 years",
        url: "https://www.hdfcbank.com/personal/save/fixed-deposits/fixed-deposit",
      },
      {
        bank: "ICICI Bank",
        rate: "3.00% - 7.10%",
        tenure: "7 days – 10 years",
        url: "https://www.icicibank.com/personal-banking/deposit/fixed-deposit",
      },
      {
        bank: "Axis Bank",
        rate: "3.50% - 7.10%",
        tenure: "7 days – 10 years",
        url: "https://www.axisbank.com/retail/deposits/fixed-deposit/features-benefits",
      },
      {
        bank: "Kotak Mahindra Bank",
        rate: "2.75% - 7.10%",
        tenure: "7 days – 10 years",
        url: "https://www.kotak.com/en/personal-banking/deposits/fixed-deposit.html",
      },
    ];

    return NextResponse.json(fds);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
