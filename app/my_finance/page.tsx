"use client";

import { useEffect, useState, useRef } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export default function FinanceSummaryPage() {
  const [mcpData, setMcpData] = useState<any | null>(null);
  const [summary, setSummary] = useState<string>("Loading summary...");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string>("");

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Load localStorage data
  useEffect(() => {
    const saved = localStorage.getItem("mcpData");
    if (saved) {
      try {
        setMcpData(JSON.parse(saved));
      } catch {
        setMcpData(null);
      }
    }
  }, []);

  // Call Gemini for summary
  useEffect(() => {
    if (!mcpData) return;

    async function fetchSummary() {
      try {
        const prompt = `Summarize the following financial data in clear, human-friendly terms with bullet points and dont use any bold or headings.no astricks:\n\n${JSON.stringify(
          mcpData,
          null,
          2
        )}`;

        const result = await model.generateContent(prompt);
        const response = result.response.text();
        setSummary(response);
      } catch (err) {
        console.error("Gemini error:", err);
        setSummary("❌ Failed to fetch summary from Gemini.");
      }
    }

    fetchSummary();
  }, [mcpData]);

  // Speak summary
  const handleSpeak = () => {
    if (!("speechSynthesis" in window)) {
      setError("❌ Text-to-Speech not supported in this browser.");
      return;
    }
    if (!summary) return;

    // Stop any ongoing speech
    window.speechSynthesis.cancel();

    const u = new SpeechSynthesisUtterance(summary);
    u.lang = "en-US";
    u.rate = 1;
    u.pitch = 1;

    u.onend = () => setIsSpeaking(false);
    u.onerror = (e: any) => {
      if (e.error === "interrupted") {
        // Normal stop/cancel case → not a real error
        setIsSpeaking(false);
        return;
      }
      console.error("TTS error:", e.error || e);
      setError(`Speech failed: ${e.error || "Unknown error"}`);
      setIsSpeaking(false);
    };

    utteranceRef.current = u;
    window.speechSynthesis.speak(u);
    setIsSpeaking(true);
    setError("");
  };

  // Stop speaking
  const handleStop = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 space-y-6">
      <h1 className="text-2xl font-bold">💰 Finance Summary</h1>

      <section className="bg-gray-800 p-4 rounded-xl">
        <h2 className="text-xl mb-2">📊 Summary</h2>
        <p className="whitespace-pre-line">{summary}</p>
      </section>

      <div className="flex gap-4">
        <button
          onClick={handleSpeak}
          disabled={isSpeaking}
          className={`px-4 py-2 rounded-lg ${
            isSpeaking
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-500"
          }`}
        >
          ▶️ Speak Summary
        </button>

        <button
          onClick={handleStop}
          disabled={!isSpeaking}
          className={`px-4 py-2 rounded-lg ${
            !isSpeaking
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-500"
          }`}
        >
          ⏹ Stop
        </button>
      </div>

      {!!error && <p className="text-red-400 mt-2">{error}</p>}

      {mcpData && (
        <section className="bg-gray-800 p-4 rounded-xl">
          <h2 className="text-xl mb-2">🏦 Raw Data</h2>
          <pre className="bg-gray-900 p-3 rounded-lg text-sm overflow-x-auto">
            {JSON.stringify(mcpData, null, 2)}
          </pre>
        </section>
      )}
    </div>
  );
}
