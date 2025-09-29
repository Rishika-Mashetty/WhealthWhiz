"use client";

import { useEffect, useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export default function HomePage() {
  const [mcpData, setMcpData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  async function fetchMcpData() {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/mcp-data");
      const data = await res.json();
      setMcpData(data);
      localStorage.setItem("mcpData", JSON.stringify(data));
    } catch (err) {
      console.error("Failed to fetch MCP data", err);
    }
    setLoading(false);
  }

  useEffect(() => {
    const saved = localStorage.getItem("mcpData");
    if (saved) {
      setMcpData(JSON.parse(saved));
    }
  }, []);

  async function askGemini() {
    if (!question || !mcpData) return;
    setAnswer("Thinking...");
    const prompt = `
You are a financial assistant.
This is the user's MCP financial data:
${JSON.stringify(mcpData, null, 2)}

The user asked: "${question}"
Respond clearly and helpfully using the data above.
    `;
    try {
      const result = await model.generateContent(prompt);
      const response = result.response.text();
      setAnswer(response);
    } catch (err) {
      console.error(err);
      setAnswer("❌ Gemini request failed.");
    }
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">💰 AI Financial Assistant</h1>

      {!mcpData && (
        <button
          onClick={fetchMcpData}
          className="px-4 py-2 bg-blue-600 text-black rounded"
        >
          {loading ? "Fetching..." : "Fetch MCP Data"}
        </button>
      )}

      {mcpData && (
        <div className="mb-4">
          <h2 className="font-semibold mb-2">📊 MCP Data (saved locally)</h2>
          <pre className="p-2 bg-gray-100 rounded max-h-60 overflow-auto text-xs text-black">
            {JSON.stringify(mcpData, null, 2)}
          </pre>
        </div>
      )}

      {mcpData && (
        <div>
          <textarea
            className="w-full p-2 border rounded mb-2"
            rows={3}
            placeholder="Ask about your finances..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <button
            onClick={askGemini}
            className="px-4 py-2 bg-green-600 text-black rounded"
          >
            Ask Gemini
          </button>
        </div>
      )}

      {answer && (
        <div className="mt-4 p-3 border rounded bg-gray-50 text-black">
          <h3 className="font-semibold mb-1">🤖 Gemini says:</h3>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}
