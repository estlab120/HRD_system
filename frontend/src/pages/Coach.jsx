import { useState } from "react";
import { api } from "../api.js";

const SEV = {
  high: "bg-rose-100 text-rose-700 border-rose-200",
  medium: "bg-amber-100 text-amber-700 border-amber-200",
  low: "bg-slate-100 text-slate-600 border-slate-200",
};

const SAMPLE =
  "김도윤 님은 원래 일을 잘함. 항상 성실하고 열심히 해서 좋음. 이번에도 당연히 목표 달성.";

export default function Coach() {
  const [draft, setDraft] = useState("");
  const [rating, setRating] = useState(4);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  function run() {
    if (!draft.trim()) return;
    setLoading(true);
    setErr(null);
    api
      .coach(draft, rating)
      .then(setResult)
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* 입력 */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold mb-1">🧭 평가자 코칭</h2>
        <p className="text-sm text-slate-500 mb-4">
          평가 초안을 입력하면 AI가 모호한 표현·편향·근거 부족을 짚어줍니다.
        </p>

        <label className="text-sm font-medium">평가 평점</label>
        <div className="flex gap-1.5 my-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setRating(n)}
              className={`w-9 h-9 rounded-lg text-sm font-semibold ${
                rating === n
                  ? "bg-brand-600 text-white"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <label className="text-sm font-medium">평가 초안</label>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={7}
          placeholder="예) 담당 프로젝트에서 …"
          className="w-full mt-2 rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200"
        />

        <div className="flex gap-2 mt-3">
          <button
            onClick={run}
            disabled={loading || !draft.trim()}
            className="px-4 py-2 rounded-xl bg-brand-600 text-white text-sm font-medium disabled:opacity-40"
          >
            {loading ? "분석 중…" : "AI 코칭 받기"}
          </button>
          <button
            onClick={() => setDraft(SAMPLE)}
            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-sm"
          >
            샘플 채우기
          </button>
        </div>
        {err && <p className="text-rose-600 text-sm mt-3">연결 실패: {err}</p>}
      </div>

      {/* 결과 */}
      <div>
        {!result && (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-400 h-full grid place-items-center">
            코칭 결과가 여기에 표시됩니다.
          </div>
        )}
        {result && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-center gap-4">
              <div className="text-4xl font-bold text-brand-600">
                {result.score}
              </div>
              <div>
                <div className="font-semibold">평가문 품질 점수</div>
                <div className="text-sm text-slate-500">{result.suggestion}</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="font-semibold mb-3">
                발견된 이슈 {result.issues.length}건
              </h3>
              {result.issues.length === 0 ? (
                <p className="text-sm text-emerald-700">
                  특별한 이슈가 발견되지 않았습니다. 👍
                </p>
              ) : (
                <div className="space-y-2">
                  {result.issues.map((it, i) => (
                    <div
                      key={i}
                      className={`border rounded-xl p-3 text-sm ${SEV[it.severity] || SEV.low}`}
                    >
                      <div className="font-semibold">{it.type}</div>
                      <div className="mt-0.5">{it.message}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="font-semibold mb-2">AI 보강 예시</h3>
              <pre className="text-sm text-slate-700 whitespace-pre-wrap font-sans">
                {result.rewrite_example}
              </pre>
            </div>
            <p className="text-xs text-slate-400">{result.disclaimer}</p>
          </div>
        )}
      </div>
    </div>
  );
}
