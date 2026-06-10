"""ESTpect MVP - FastAPI 백엔드.

AI 기반 성과관리/평가 (HRD_system 프로젝트 1).
기능: 360도 피드백 자동 요약 / 평가 사이클 대시보드 / 평가자 코칭.
현재 AI는 목업(규칙 기반)이며, mock_data.py의 함수만 LLM 호출로 교체하면 됩니다.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import mock_data as db

app = FastAPI(title="ESTpect API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # MVP: 전체 허용
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---- 헬스체크 -------------------------------------------------------------
@app.get("/api/health")
def health():
    return {"status": "ok", "service": "ESTpect API", "version": "0.1.0"}


# ---- 대시보드 / 평가 사이클 -----------------------------------------------
@app.get("/api/cycles")
def list_cycles():
    out = []
    for c in db.CYCLES:
        rate = round(c["submitted"] / c["total_targets"] * 100) if c["total_targets"] else 0
        out.append({**c, "progress": rate})
    return {"cycles": out}


@app.get("/api/dashboard")
def dashboard():
    active = [c for c in db.CYCLES if c["status"] == "in_progress"]
    total = sum(c["total_targets"] for c in active)
    submitted = sum(c["submitted"] for c in active)
    return {
        "active_cycles": len(active),
        "total_targets": total,
        "submitted": submitted,
        "completion_rate": round(submitted / total * 100) if total else 0,
        "employees_with_feedback": len(db.EMPLOYEES),
    }


# ---- 평가 대상자 + 360 피드백 ----------------------------------------------
@app.get("/api/employees")
def list_employees():
    return {
        "employees": [
            {
                "id": e["id"], "name": e["name"], "team": e["team"],
                "position": e["position"], "feedback_count": len(e["feedbacks"]),
            }
            for e in db.EMPLOYEES
        ]
    }


def _find_employee(emp_id: str) -> dict:
    for e in db.EMPLOYEES:
        if e["id"] == emp_id:
            return e
    raise HTTPException(status_code=404, detail="대상자를 찾을 수 없습니다.")


@app.get("/api/employees/{emp_id}/feedbacks")
def employee_feedbacks(emp_id: str):
    e = _find_employee(emp_id)
    return {"employee": {"id": e["id"], "name": e["name"], "team": e["team"]},
            "feedbacks": e["feedbacks"]}


@app.get("/api/employees/{emp_id}/summary")
def employee_summary(emp_id: str):
    """360도 피드백 자동 요약 (목업 AI)."""
    e = _find_employee(emp_id)
    return db.summarize_feedback(e)


# ---- 평가자 코칭 -----------------------------------------------------------
class CoachRequest(BaseModel):
    draft: str
    rating: int | None = None


@app.post("/api/coach")
def coach(req: CoachRequest):
    """평가자가 작성한 평가 초안을 코칭 (목업 AI)."""
    return db.coach_review(req.draft, req.rating)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
