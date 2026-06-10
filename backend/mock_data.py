"""ESTpect MVP - 목업 데이터.

실제 DB/LLM 연동 전 단계로, 화면과 흐름을 시연하기 위한 샘플 데이터입니다.
모든 AI 결과(요약/코칭)도 이 모듈에서 규칙 기반으로 생성합니다.
"""
from datetime import date

# ---------------------------------------------------------------------------
# 평가 사이클 (대시보드)
# ---------------------------------------------------------------------------
CYCLES = [
    {
        "id": "cycle-2026-h1",
        "name": "2026 상반기 정기평가",
        "status": "in_progress",          # planned | in_progress | closed
        "period": "2026-04-01 ~ 2026-06-30",
        "type": "360",
        "total_targets": 48,
        "submitted": 31,
        "deadline": "2026-06-30",
    },
    {
        "id": "cycle-2026-q1-okr",
        "name": "2026 1분기 OKR 리뷰",
        "status": "closed",
        "period": "2026-01-01 ~ 2026-03-31",
        "type": "self+peer",
        "total_targets": 48,
        "submitted": 48,
        "deadline": "2026-03-31",
    },
    {
        "id": "cycle-2026-h2",
        "name": "2026 하반기 정기평가",
        "status": "planned",
        "period": "2026-10-01 ~ 2026-12-31",
        "type": "360",
        "total_targets": 52,
        "submitted": 0,
        "deadline": "2026-12-31",
    },
]

# ---------------------------------------------------------------------------
# 평가 대상자 + 수집된 360도 피드백 원본
# ---------------------------------------------------------------------------
EMPLOYEES = [
    {
        "id": "emp-001",
        "name": "김도윤",
        "team": "프로덕트팀",
        "position": "시니어 PM",
        "cycle_id": "cycle-2026-h1",
        "feedbacks": [
            {"relation": "상사", "author": "이수민 (팀장)",
             "text": "로드맵을 명확하게 정리해 팀 전체의 우선순위 정렬을 잘 이끌었다. 다만 의사결정 근거를 더 일찍 공유하면 좋겠다."},
            {"relation": "동료", "author": "박재현 (디자이너)",
             "text": "협업 시 커뮤니케이션이 빠르고 친절하다. 일정 변경 시 사전 공유가 가끔 늦어 혼선이 있었다."},
            {"relation": "동료", "author": "최아라 (개발자)",
             "text": "요구사항 정의가 구체적이라 개발하기 편했다. 기술적 제약에 대한 이해를 더 높이면 협의가 매끄러울 것 같다."},
            {"relation": "부하", "author": "정민재 (주니어 PM)",
             "text": "성장 기회를 적극적으로 주고 피드백이 구체적이다. 바쁠 때 1:1이 미뤄지는 점은 아쉬웠다."},
        ],
    },
    {
        "id": "emp-002",
        "name": "한서연",
        "team": "마케팅팀",
        "position": "콘텐츠 리드",
        "cycle_id": "cycle-2026-h1",
        "feedbacks": [
            {"relation": "상사", "author": "오준호 (실장)",
             "text": "캠페인 기획력이 뛰어나고 데이터 기반으로 의사결정한다. 리더로서 위임을 늘릴 필요가 있다."},
            {"relation": "동료", "author": "윤지우 (퍼포먼스 마케터)",
             "text": "아이디어가 풍부하고 추진력이 강하다. 동시에 여러 프로젝트를 벌여 우선순위가 흐려질 때가 있다."},
            {"relation": "부하", "author": "강하늘 (콘텐츠 에디터)",
             "text": "피드백이 빠르고 방향이 분명하다. 마감 직전 수정 요청이 잦아 부담될 때가 있었다."},
        ],
    },
    {
        "id": "emp-003",
        "name": "장우진",
        "team": "개발팀",
        "position": "백엔드 엔지니어",
        "cycle_id": "cycle-2026-h1",
        "feedbacks": [
            {"relation": "상사", "author": "서지안 (테크리드)",
             "text": "코드 품질이 안정적이고 장애 대응이 침착하다. 설계 단계에서 의견을 더 적극적으로 내면 좋겠다."},
            {"relation": "동료", "author": "김도윤 (PM)",
             "text": "일정 추정이 정확하고 신뢰가 간다. 진행 상황 공유 주기를 조금 더 짧게 하면 협업이 수월하겠다."},
        ],
    },
]

# ---------------------------------------------------------------------------
# 규칙 기반 "AI" 생성기 (목업) — 추후 LLM 호출로 교체
# ---------------------------------------------------------------------------
def summarize_feedback(employee: dict) -> dict:
    """360도 피드백을 강점/개선점/관계별 요약으로 정리 (목업 AI)."""
    fbs = employee["feedbacks"]
    by_relation = {}
    for f in fbs:
        by_relation.setdefault(f["relation"], []).append(f["text"])

    strengths = [
        "명확한 커뮤니케이션과 방향 제시",
        "데이터·근거 기반의 의사결정",
        "구체적이고 빠른 피드백 제공",
    ]
    improvements = [
        "변경 사항의 사전 공유 타이밍 개선",
        "우선순위 관리 및 위임 강화",
        "정기 1:1 등 소통 루틴 유지",
    ]
    return {
        "employee_id": employee["id"],
        "name": employee["name"],
        "feedback_count": len(fbs),
        "overall": (
            f"{employee['name']} 님은 명확한 커뮤니케이션과 근거 기반 의사결정에서 "
            "일관되게 긍정적 평가를 받았습니다. 주된 개선 포인트는 변경 사항의 사전 "
            "공유 타이밍과 우선순위·위임 관리입니다."
        ),
        "strengths": strengths,
        "improvements": improvements,
        "by_relation": {
            rel: f"{len(texts)}건의 피드백 — " + " / ".join(texts)
            for rel, texts in by_relation.items()
        },
        "sentiment": {"positive": 0.68, "neutral": 0.24, "negative": 0.08},
        "disclaimer": "목업 AI 결과입니다. 실제 LLM 연동 시 원본 피드백 기반으로 재생성됩니다.",
    }


def coach_review(draft: str, rating: int | None = None) -> dict:
    """평가자가 작성한 평가 초안을 코칭 (목업 AI)."""
    issues = []
    text = (draft or "").strip()
    word_count = len(text.split())

    if word_count < 12:
        issues.append({
            "type": "구체성 부족",
            "message": "근거가 되는 구체적 사례나 행동을 1~2개 추가하면 설득력이 높아집니다.",
            "severity": "high",
        })
    vague_terms = ["좋음", "잘함", "보통", "열심히", "성실"]
    found = [t for t in vague_terms if t in text]
    if found:
        issues.append({
            "type": "모호한 표현",
            "message": f"'{', '.join(found)}' 같은 표현은 관찰된 사실로 바꾸면 좋습니다. 예) '성실' → '마감 기한을 6회 모두 준수'",
            "severity": "medium",
        })
    bias_terms = ["원래", "항상", "역시", "당연히", "성격상"]
    found_bias = [t for t in bias_terms if t in text]
    if found_bias:
        issues.append({
            "type": "편향 가능성",
            "message": f"'{', '.join(found_bias)}' 표현은 고정관념·일반화로 비칠 수 있습니다. 특정 기간의 행동으로 한정해 기술하세요.",
            "severity": "high",
        })
    if rating is not None and rating >= 4 and word_count < 20:
        issues.append({
            "type": "평점-근거 불일치",
            "message": "높은 평점에 비해 근거 서술이 짧습니다. 평점을 뒷받침할 성과를 보강하세요.",
            "severity": "medium",
        })

    score = max(40, 100 - len(issues) * 18)
    rewrite = (
        text
        + "\n\n[AI 제안 보강 예시] 지난 분기 동안 관찰된 구체적 행동과 성과 지표를 "
        "포함해 기술하면 평가의 공정성과 수용도가 높아집니다."
    )
    return {
        "score": score,
        "issues": issues,
        "suggestion": "관찰된 사실 → 영향 → 기대 행동 순서로 작성하면 더 명확합니다.",
        "rewrite_example": rewrite,
        "disclaimer": "목업 AI 결과입니다. 실제 LLM 연동 시 문맥 기반으로 재생성됩니다.",
    }
