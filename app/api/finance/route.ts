// app/api/finance/route.ts
import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";
import path from "path";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY as string;
const MCP_SERVER_URL = "https://mcp.fi.money:8080/mcp/stream";
const DATA_FILE = path.resolve("./mcp_data.json");

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

function saveData(data: any) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}
function loadData() {
  if (fs.existsSync(DATA_FILE)) {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  }
  return null;
}
function clearData() {
  if (fs.existsSync(DATA_FILE)) fs.unlinkSync(DATA_FILE);
}

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();

    // Load cached data
    let financialData = loadData();

    if (!financialData) {
      const res = await fetch(`${MCP_SERVER_URL}/fetch_net_worth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      const text = await res.text();
      let data: any;

      try {
        data = JSON.parse(text);
      } catch {
        // 🔑 If "Invalid session ID", force re-login
        if (text.includes("Invalid session ID")) {
          clearData();
          return NextResponse.json({
            requiresLogin: true,
            loginUrl: "https://fi.money/wealth-mcp-login", // base login URL
            reason: "Session expired",
          });
        }

        return NextResponse.json({ error: "MCP Error", raw: text }, { status: 502 });
      }

      if (data.login_url) {
        return NextResponse.json({
          requiresLogin: true,
          loginUrl: data.login_url,
        });
      }

      financialData = data;
      saveData(financialData);
    }

    // If no query → just return data
    if (!query) {
      return NextResponse.json({ data: financialData });
    }

    // Otherwise → ask Gemini
    const prompt = `
You are a financial assistant.
This is the user's MCP financial data:
${JSON.stringify(financialData, null, 2)}

The user asked: "${query}"
Respond clearly and helpfully using the data above.
    `;

    const geminiResp = await model.generateContent(prompt);

    return NextResponse.json({
      data: financialData,
      response: geminiResp.response.text(),
    });
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
