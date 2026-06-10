import { useEffect, useState } from "react";
import { api } from "../api.js";

const REL_COLOR = {
  상사: "bg-indigo-100 text-indigo-700",
  동료: "bg-sky-100 text-sky-700",
  부하: "bg-teal-100 text-teal-700",
};

export default function Feedback() {
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState(null);
  const [summary, setSummary] = useState(null);
  const [raw, setRaw] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    api.employees().then((d) => setEmployees(d.employees)).catch((e) => setErr(e.message));
  }, []);

  function select(emp) {
    setSelected(emp);
    setSummary(null);
    setRaw(null);
    setLoading(true);
    Promise.all([api.summary(emp.id), api.feedbacks(emp.id)])
      .then(([s, f]) => {
        setSummary(s);
        setRaw(f.feedbacks);
      })
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }

  if (err)
    return (
      <div className="bg-rose-50 text-rose-700 rounded-xl p-4 text-sm">
        백엔드 연결 실패: {err}
      </div>
    );

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* 대상자 목록 */}
      <div className="space-y-2">
        <h2 className="text-sm font-semibold text-slate-500 mb-2">평가 대상자</h2>
        {employees.map((e) => (
          <button
            key={e.id}
            onClick={() => select(e)}
            className={`w-full text-left bg-white rounded-xl border p-4 transition ${
              selected?.id === e.id
                ? "border-brand-500 ring-2 ring-brand-100"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className="font-semibold">{e.name}</div>
            <div className="text-xs text-slate-400">
              {e.team} · {e.position}
            </div>
            <div className="text-xs text-brand-600 mt-1">
              피드백 {e.feedback_count}건
            </div>
          </button>
        ))}
      </div>

      {/* 요약 결과 */}
      <div className="md:col-span-2">
        {!selected && (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-400">
            왼쪽에서 대상자를 선택하면 AI가 360도 피드백을 요약합니다.
          </div>
        )}
        {loading && <div className="text-slate-400">AI가 요약 중…</div>}
        {summary && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-bold">
                  🔮 {summary.name} · AI 요약
                </h2>
                <span className="text-xs text-slate-400">
                  피드백 {summary.feedback_count}건 종합
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                {summary.overall}
              </p>

              {/* 감성 분포 */}
              <div className="mt-4">
                <div className="flex h-2.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-400" style={{ width: `${summary.sentiment.positive * 100}%` }} />
                  <div className="bg-slate-300" style={{ width: `${summary.sentiment.neutral * 100}%` }} />
                  <div className="bg-rose-400" style={{ width: `${summary.sentiment.negative * 100}%` }} />
                </div>
                <div className="flex gap-4 text-xs text-slate-500 mt-1">
                  <span>긍정 {Math.round(summary.sentiment.positive * 100)}%</span>
                  <span>중립 {Math.round(summary.sentiment.neutral * 100)}%</span>
                  <span>부정 {Math.round(summary.sentiment.negative * 100)}%</span>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h3 className="font-semibold text-emerald-700 mb-2">강점</h3>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {summary.strengths.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h3 className="font-semibold text-amber-700 mb-2">개선점</h3>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {summary.improvements.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="font-semibold mb-3">관계별 요약</h3>
              <div className="space-y-2">
                {Object.entries(summary.by_relation).map(([rel, text]) => (
                  <div key={rel} className="flex gap-3 text-sm">
                    <span className={`shrink-0 h-fit text-xs px-2 py-0.5 rounded-full ${REL_COLOR[rel] || "bg-slate-100 text-slate-600"}`}>
                      {rel}
                    </span>
                    <span className="text-slate-700">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <details className="bg-white rounded-2xl border border-slate-200 p-5">
              <summary className="cursor-pointer text-sm font-medium text-slate-600">
                원본 피드백 보기 ({raw?.length || 0}건)
              </summary>
              <div className="mt-3 space-y-3">
                {raw?.map((f, i) => (
                  <div key={i} className="text-sm border-l-2 border-slate-200 pl-3">
                    <div className="text-xs text-slate-400">
                      [{f.relation}] {f.author}
                    </div>
                    <div className="text-slate-700">{f.text}</div>
                  </div>
                ))}
              </div>
            </details>

            <p className="text-xs text-slate-400">{summary.disclaimer}</p>
          </div>
        )}
      </div>
    </div>
  );
}
