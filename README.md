# ESTpect

> AI 기반 성과관리 · 평가 플랫폼 (HRD System 프로젝트 1)

ESTpect는 **360도 피드백 자동 요약 · 평가 사이클 대시보드 · 평가자 코칭**을 제공하는
AI 성과관리 서비스의 MVP입니다. Lemonbase(레몬베이스)를 참고했습니다.

> 이름 ESTpect = ESTsoft + Respect/Inspect — 동료를 존중하며 성과를 들여다본다는 의미.

현재 단계의 AI 기능(피드백 요약, 평가 코칭)은 **목업(규칙 기반)**으로 동작합니다.
`backend/mock_data.py`의 `summarize_feedback`, `coach_review` 함수만 LLM 호출로
교체하면 실제 AI로 전환됩니다.

## 주요 기능 (MVP)

| 기능 | 설명 |
|------|------|
| 📊 대시보드 | 평가 사이클·제출률·대상자 현황을 한눈에 |
| 🔮 360 피드백 요약 | 상사/동료/부하 피드백을 강점·개선점·감성으로 자동 요약 |
| 🧭 평가자 코칭 | 평가 초안의 모호한 표현·편향·근거 부족을 AI가 진단 |

## 기술 스택

- **백엔드**: FastAPI (Python), 목업 데이터
- **프론트엔드**: React + Vite + Tailwind CSS (CDN)

## 실행 방법

### 1. 백엔드

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
# API 문서: http://localhost:8000/docs
```

### 2. 프론트엔드

```bash
cd frontend
npm install
npm run dev
# http://localhost:5173 (개발 시 /api 요청은 8000으로 프록시됨)
```

## 폴더 구조

```
HRD_system/
├── backend/
│   ├── main.py          # FastAPI 엔드포인트
│   ├── mock_data.py     # 샘플 데이터 + 목업 AI 로직
│   └── requirements.txt
└── frontend/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── App.jsx      # 탭 네비게이션
        ├── api.js       # API 클라이언트
        └── pages/       # Dashboard / Feedback / Coach
```

## 로드맵

- [ ] 목업 AI → 실제 LLM(Claude/OpenAI) 연동
- [ ] 평가 가이드 자동 생성 (프로젝트 1 4번째 기능)
- [ ] DB 연동 및 사용자 인증
- [ ] 평가 사이클 생성/관리 CRUD
