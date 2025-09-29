"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

type Message = { sender: "user" | "bot"; text: string };

export default function ChatbotPage() {
  const searchParams = useSearchParams();
  const promptName = searchParams.get("prompt") || "";

  const [initialPrompt, setInitialPrompt] = useState(
    "You are a helpful assistant."
  );
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [mcpData, setMcpData] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("mcpData");
    setMcpData(saved);
  }, []);

  useEffect(() => {
    if (promptName) {
      fetch(`/prompts/${promptName}.txt`)
        .then((res) => res.text())
        .then((text) => setInitialPrompt(text))
        .catch(() => setInitialPrompt("You are a helpful assistant."));
    }
  }, [promptName]);

  async function sendMessage(userInput?: string, isInitial?: boolean) {
    const messageText = userInput ?? input;
    if (!messageText.trim()) return;

    if (!isInitial) {
      const userMsg: Message = { sender: "user", text: messageText };
      setMessages((prev) => [...prev, userMsg]);
      if (!userInput) setInput("");
    }

    try {
      const finalPrompt = isInitial
        ? initialPrompt
        : `${initialPrompt}User's data: ${mcpData}\n\nUser Question: ${messageText}`;

      const result = await model.generateContent(finalPrompt);
      const response = result.response.text();

      const botMsg: Message = { sender: "bot", text: response };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Failed to get response from Gemini." },
      ]);
    }
  }

  useEffect(() => {
    if (initialPrompt && promptName) {
      sendMessage(initialPrompt, true);
    }
  }, [initialPrompt]);

  return (
    <div className="flex flex-col h-screen">
      <header className="bg-gray-600 text-white p-4 font-bold text-xl">
        🤖 Gemini Chatbot
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-100">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 rounded-lg max-w-4xl whitespace-pre-line ${
                msg.sender === "user"
                  ? "bg-blue-500 text-white"
                  : "bg-white text-gray-800 border"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t flex space-x-2">
        <input
          type="text"
          className="flex-1 p-2 border rounded"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={() => sendMessage()}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
