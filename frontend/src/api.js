// ESTpect API 클라이언트. 개발 시 vite proxy(/api -> :8000) 사용.
const BASE = "";

async function get(path) {
  const res = await fetch(`${BASE}/api${path}`);
  if (!res.ok) throw new Error(`GET ${path} 실패 (${res.status})`);
  return res.json();
}

async function post(path, body) {
  const res = await fetch(`${BASE}/api${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`POST ${path} 실패 (${res.status})`);
  return res.json();
}

export const api = {
  dashboard: () => get("/dashboard"),
  cycles: () => get("/cycles"),
  employees: () => get("/employees"),
  summary: (id) => get(`/employees/${id}/summary`),
  feedbacks: (id) => get(`/employees/${id}/feedbacks`),
  coach: (draft, rating) => post("/coach", { draft, rating }),
};
