// "use client";
// import { useEffect, useState } from "react";
// import { GoogleGenerativeAI } from "@google/generative-ai";
// import { GoogleGenAI } from "@google/genai"; // 👈 for image generation

// const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
// const imgAI = new GoogleGenAI({
//   apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY!,
// });

// interface Trend {
//   title: string;
//   summary: string;
//   image: string;
// }

// export default function PublicTrends() {
//   const [trends, setTrends] = useState<Trend[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchTrends = async () => {
//       setLoading(true);
//       try {
//         const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

//         const prompt = `Give me 5 latest global trends in finance.
//         Each trend must have:
//         - Title
//         - Short 2-line summary
//         - Suggest a suitable image description.
//         Return JSON array with fields: title, summary, imageDescription.`;

//         const result = await model.generateContent(prompt);
//         const text = result.response.text();

//         let parsed: any[] = [];
//         try {
//           const clean = text
//             .replace(/```json/i, "")
//             .replace(/```/g, "")
//             .trim();
//           parsed = JSON.parse(clean);
//         } catch (e) {
//           console.error("Failed to parse trends JSON:", text);
//           parsed = [];
//         }

//         // 🔥 Generate images for each trend
//         const withImages = await Promise.all(
//           parsed.map(async (trend: any) => {
//             try {
//               const imgRes = await imgAI.models.generateImages({
//                 model: "imagen-4.0-generate-001",
//                 prompt: trend.imageDescription || trend.title,
//                 config: { numberOfImages: 1 },
//               });

//               const firstImg = imgRes.generatedImages?.[0];

//               let imgSrc = "/placeholder.png";

//               if (firstImg?.image?.imageBytes) {
//                 // Convert Uint8Array to base64 string
//                 const bytes = firstImg.image.imageBytes; // Uint8Array
//                 let binary = "";
//                 const len = bytes.length;
//                 for (let i = 0; i < len; i++) {
//                   binary += String.fromCharCode(bytes[i]);
//                 }
//                 const base64 = btoa(binary);
//                 imgSrc = `data:image/png;base64,${base64}`;
//               }

//               return {
//                 title: trend.title,
//                 summary: trend.summary,
//                 image: imgSrc,
//               };
//             } catch (err) {
//               console.error("Image generation failed:", err);
//               return {
//                 title: trend.title,
//                 summary: trend.summary,
//                 image: "/placeholder.png",
//               };
//             }
//           })
//         );

//         setTrends(withImages);
//       } catch (err) {
//         console.error(err);
//         setError("Failed to fetch trends.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTrends();
//   }, []);

//   const speakSummary = (text: string) => {
//     window.speechSynthesis.cancel();
//     const u = new SpeechSynthesisUtterance(text);
//     u.onstart = () => setIsSpeaking(true);
//     u.onend = () => setIsSpeaking(false);
//     u.onerror = (e) => {
//       console.error("TTS error:", e);
//       setError("Speech failed.");
//       setIsSpeaking(false);
//     };
//     window.speechSynthesis.speak(u);
//   };

//   const stopSpeaking = () => {
//     window.speechSynthesis.cancel();
//     setIsSpeaking(false);
//   };

//   return (
//     <div className="p-6 space-y-6">
//       <h1 className="text-3xl font-bold text-center">🌍 Public Trends</h1>
//       {loading && <p className="text-center">Fetching latest trends...</p>}
//       {error && <p className="text-center text-red-500">{error}</p>}

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {trends.map((trend, idx) => (
//           <div key={idx} className="p-4 border rounded-xl shadow bg-white">
//             <img
//               src={trend.image}
//               alt={trend.title}
//               className="w-full h-40 object-cover rounded-md"
//             />
//             <h2 className="text-xl font-semibold mt-2">{trend.title}</h2>
//             <p className="text-gray-600 mt-1">{trend.summary}</p>
//             <div className="flex gap-3 mt-3">
//               <button
//                 className="px-3 py-1 bg-blue-500 text-white rounded-md"
//                 onClick={() => speakSummary(trend.summary)}
//                 disabled={isSpeaking}
//               >
//                 🔊 Read Out
//               </button>
//               <button
//                 className="px-3 py-1 bg-red-500 text-white rounded-md"
//                 onClick={stopSpeaking}
//               >
//                 ⏹ Stop
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
