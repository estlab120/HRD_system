import { useEffect, useState } from "react";
import { api } from "../api.js";

const STATUS = {
  planned: { label: "예정", cls: "bg-slate-100 text-slate-600" },
  in_progress: { label: "진행 중", cls: "bg-blue-100 text-blue-700" },
  closed: { label: "마감", cls: "bg-emerald-100 text-emerald-700" },
};

function Stat({ label, value, sub }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
      <div className="text-sm text-slate-500">{label}</div>
      <div className="text-3xl font-bold mt-1">{value}</div>
      {sub && <div className="text-xs text-slate-400 mt-1">{sub}</div>}
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [cycles, setCycles] = useState([]);
  const [err, setErr] = useState(null);

  useEffect(() => {
    Promise.all([api.dashboard(), api.cycles()])
      .then(([d, c]) => {
        setStats(d);
        setCycles(c.cycles);
      })
      .catch((e) => setErr(e.message));
  }, []);

  if (err)
    return (
      <div className="bg-rose-50 text-rose-700 rounded-xl p-4 text-sm">
        백엔드에 연결할 수 없습니다. FastAPI 서버(8000)가 실행 중인지 확인하세요. ({err})
      </div>
    );
  if (!stats) return <div className="text-slate-400">불러오는 중…</div>;

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-bold mb-4">평가 현황</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Stat label="진행 중 사이클" value={stats.active_cycles} />
          <Stat label="평가 대상자" value={stats.total_targets} sub="진행 중 사이클 합계" />
          <Stat label="제출 완료" value={stats.submitted} />
          <Stat label="제출률" value={`${stats.completion_rate}%`} />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-4">평가 사이클</h2>
        <div className="space-y-3">
          {cycles.map((c) => {
            const s = STATUS[c.status] || STATUS.planned;
            return (
              <div
                key={c.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center gap-4"
              >
                <div className="flex-1 min-w-[200px]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{c.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${s.cls}`}>
                      {s.label}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">
                      {c.type}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {c.period} · 마감 {c.deadline}
                  </div>
                </div>
                <div className="w-48">
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>{c.submitted}/{c.total_targets} 제출</span>
                    <span>{c.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-brand-500"
                      style={{ width: `${c.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
