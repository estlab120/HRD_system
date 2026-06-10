import { useState } from "react";
import Dashboard from "./pages/Dashboard.jsx";
import Feedback from "./pages/Feedback.jsx";
import Coach from "./pages/Coach.jsx";

const TABS = [
  { id: "dashboard", label: "대시보드", icon: "📊" },
  { id: "feedback", label: "360 피드백 요약", icon: "🔮" },
  { id: "coach", label: "평가자 코칭", icon: "🧭" },
];

export default function App() {
  const [tab, setTab] = useState("dashboard");

  return (
    <div className="min-h-screen font-sans text-slate-800">
      {/* 상단 바 */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-600 text-white grid place-items-center font-bold">
            E
          </div>
          <div>
            <div className="font-bold text-lg leading-tight">ESTpect</div>
            <div className="text-xs text-slate-400 leading-tight">
              AI 성과관리 · 평가
            </div>
          </div>
          <span className="ml-3 text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
            MVP · 목업 AI
          </span>
          <div className="ml-auto text-sm text-slate-500">HRD System</div>
        </div>
      </header>

      {/* 탭 */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 flex gap-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-3 text-sm font-medium border-b-2 -mb-px transition ${
                tab === t.id
                  ? "border-brand-600 text-brand-700"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <span className="mr-1.5">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      {/* 본문 */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {tab === "dashboard" && <Dashboard />}
        {tab === "feedback" && <Feedback />}
        {tab === "coach" && <Coach />}
      </main>

      <footer className="max-w-6xl mx-auto px-6 py-8 text-center text-xs text-slate-400">
        ESTpect MVP · 레몬베이스 참고 · AI 결과는 현재 목업입니다
      </footer>
    </div>
  );
}
