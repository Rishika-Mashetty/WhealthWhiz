import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://www.amfiindia.com/spages/NAVAll.txt");
    const text = await res.text();

    const lines = text.split("\n").filter((l) => l.trim());
    const funds = lines
      .map((line) => line.split(";"))
      .filter((parts) => parts.length >= 6)
      .slice(1, 11)
      .map((parts) => {
        const schemeCode = parts[0];
        const name = parts[3];
        const nav = parseFloat(parts[4]) || 0;
        const date = parts[5];

        // Use scheme code in URL (if supported), else fallback to name-based
        const urlByCode = `https://www.moneycontrol.com/mutual-funds/nav/${schemeCode}`;
        const urlByName = `https://www.moneycontrol.com/mutual-funds/nav/${name
          .toLowerCase()
          .replace(/\s+/g, "-")}`;

        return {
          schemeCode,
          name,
          nav,
          date,
          url: urlByCode,   // try code-based first
          fallbackUrl: urlByName,
        };
      });

    return NextResponse.json(funds);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
