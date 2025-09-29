"use client";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
export default function DashboardPage() {
  const router = useRouter();
  const [mcpData, setMcpData] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("mcpData");
    setMcpData(saved);
  }, []);
  const goToChatbot = (prompt: string) => {
    router.push(`/chatbot?prompt=${encodeURIComponent(prompt)}`);
  };

  return (
    // <div className="flex justify-center items-center min-h-screen">
    <div>
      <header className="fixed top-0 left-0 w-full bg-gray-500 text-white p-4 flex items-center">
        <h1 className="text-lg font-bold">My App</h1>
        <nav className="space-x-4 ml-auto">
          <a href="/modes" className="hover:underline">
            Modes
          </a>
          <a href="/notifications" className="hover:underline">
            Notification
          </a>
          <a href="/settings" className="hover:underline">
            Settings
          </a>
        </nav>
      </header>
      <div className="p-6 space-y-4 my-14">
        <div className="text-center text-lg">Your Finance</div>
        <div className="flex justify-center items-center">
          <div className="grid grid-cols-4 gap-4">
            <Button onClick={()=>router.push("/mutual_funds")}>Mutual Funds</Button>
            <Button onClick={() => router.push("/savings_balance")}>Balance</Button>
            <Button onClick={()=>router.push("/credit_card_details")}>Credit Card</Button>
            <Button onClick={()=>router.push("/pension_funds")}>Provident Funds</Button>
          </div>
        </div>

        <div className="text-center text-lg">Finance Market</div>
        <div className="flex justify-center items-center">
          <div className="grid grid-cols-3 gap-4">
            <Button onClick={()=>router.push("/stocks")}>Stocks</Button>
            <Button onClick={()=>router.push("/mutual_funds_total")}>Mutual Funds</Button>
            <Button onClick={()=>router.push("/fixeddeposits")}>Fixed Deposits</Button>
            {/* <Button>Expense tracker</Button> */}
          </div>
        </div>

        <div className="text-center text-lg">Talk to AI</div>
        <div className="flex justify-center items-center">
          <div className="grid grid-cols-5 gap-4">
            <Button onClick={() => goToChatbot("what_if_scenario_engine")}>
              What If Scenerio Engine
            </Button>
            <Button onClick={() => goToChatbot("goal_to_plan_auto_generator")}>Goal to Plan Auto Generator</Button>
            <Button onClick={() => goToChatbot("purchase_justification_ai")}>Purchase Justification AI</Button>
            <Button onClick={() => goToChatbot("loss_recovery_planner")}>Loss recovery Planner</Button>
            <Button onClick={() => goToChatbot("smart_gift_planner")}>Smart Gift Planner</Button>
          </div>
        </div>

        <div className="text-center text-lg">Services</div>
        <div className="flex justify-center items-center">
          <div className="grid grid-cols-2 gap-4">
            <Button onClick={()=>router.push("/public_trends")}>Public Trends</Button>
            <Button onClick={()=>router.push("/my_finance")}>My Finance</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
