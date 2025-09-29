// app/settings/page.tsx
"use client";

import { useState } from "react";

type Lifestyle =
  | "digital nomad"
  | "corporate exec"
  | "student"
  | "new parent"
  | "freelancer"
  | "normal";

type Tone =
  | "strict ca"
  | "cool gen z finance bro"
  | "emphatetic advisor"
  | "comedian banker"
  | "normal";

export default function SettingsPage() {
  const [lifestyle, setLifestyle] = useState<Lifestyle>("normal");
  const [tone, setTone] = useState<Tone>("normal");

  // ✅ New: independent modes
  const [modes, setModes] = useState({
    teach: false,
    couples: false,
    privacy: false,
    emergency: false,
    offline: false,
  });

  const toggleMode = (key: keyof typeof modes) => {
    setModes((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    alert(`Saved Settings:
Lifestyle: ${lifestyle}
AI Tone: ${tone}
Modes: ${JSON.stringify(modes, null, 2)}`);
  };

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      {/* Lifestyle */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Lifestyle</h2>
        <select
          value={lifestyle}
          onChange={(e) => setLifestyle(e.target.value as Lifestyle)}
          className="border rounded px-4 py-2 bg-white text-black"
        >
          <option value="digital nomad">Digital Nomad</option>
          <option value="corporate exec">Corporate Exec</option>
          <option value="student">Student</option>
          <option value="new parent">New Parent</option>
          <option value="freelancer">Freelancer</option>
          <option value="normal">Normal</option>
        </select>
      </section>

      {/* AI Tone */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">AI Tone</h2>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value as Tone)}
          className="border rounded px-4 py-2 bg-white text-black"
        >
          <option value="strict ca">Strict CA</option>
          <option value="cool gen z finance bro">Cool Gen Z Finance Bro</option>
          <option value="emphatetic advisor">Emphatetic Advisor</option>
          <option value="comedian banker">Comedian Banker</option>
          <option value="normal">Normal</option>
        </select>
      </section>

      {/* ✅ Modes as Toggle Buttons */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Modes</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { key: "teach", label: "📘 Teach Me Finance" },
            { key: "couples", label: "💑 Couples Finance" },
            { key: "privacy", label: "🔒 Privacy" },
            { key: "emergency", label: "🚨 Emergency" },
            { key: "offline", label: "📴 Offline" },
          ].map((mode) => (
            <button
              key={mode.key}
              onClick={() => toggleMode(mode.key as keyof typeof modes)}
              className={`px-4 py-2 rounded-full border transition 
                ${
                  modes[mode.key as keyof typeof modes]
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </section>

      {/* Save */}
      <button
        onClick={handleSave}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
      >
        Save Settings
      </button>
    </div>
  );
}
