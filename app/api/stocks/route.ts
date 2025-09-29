import { NextResponse } from "next/server";

export async function GET() {
  try {
    const indices = ["NIFTY 50", "NIFTY BANK", "SENSEX"];

    const fetchIndex = async (index: string) => {
      const res = await fetch(
        `https://www.nseindia.com/api/equity-stockIndices?index=${encodeURIComponent(index)}`,
        {
          headers: {
            "User-Agent": "Mozilla/5.0",
            "Accept": "application/json",
            "Referer": "https://www.nseindia.com",
          },
        }
      );
      const data = await res.json();

      return data.data.map((stock: any) => ({
        symbol: stock.symbol,
        price: stock.lastPrice,
        change: stock.pChange,
        url: `https://www.nseindia.com/get-quotes/equity?symbol=${stock.symbol}`,
      }));
    };

    const [nifty, banknifty, sensex] = await Promise.all([
      fetchIndex("NIFTY 50"),
      fetchIndex("NIFTY BANK"),
      fetchIndex("NIFTY 50"), // ⚠️ BSE Sensex not in NSE API → needs BSE feed
    ]);

    return NextResponse.json({ nifty, banknifty, sensex });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
