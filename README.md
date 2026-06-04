# Macro Radar 🔴

> CFTC COT 포지셔닝 + AI 반도체 모멘텀으로 매크로 사이클을 읽는 트레이더 대시보드

## 실데이터 현황

| 데이터 | 소스 | 비용 | 상태 |
|--------|------|------|------|
| COT 포지셔닝 (구리·금·은·팔라듐·WTI·가스) | CFTC Socrata API | **무료** | ✅ 실데이터 |
| 반도체 주식 (NVDA·AMD·TSM·ASML 등) | Yahoo Finance | **무료** | ✅ 실데이터 |
| 코모디티 현물가 (선물 티커) | Yahoo Finance | **무료** | ✅ 실데이터 |
| COT 과거 히스토리 (차트) | CFTC (26주) | **무료** | ⚠️ 현재 더미 |

## 로컬 실행

```bash
npm install
npm run dev   # → http://localhost:3000
```

환경변수 불필요 — CFTC와 Yahoo Finance 모두 인증 없이 호출 가능.

## Vercel 배포

```bash
npm i -g vercel
vercel
```

환경변수 설정 없이 바로 배포 가능.

## 업그레이드 로드맵

### Phase 1 — 지금 바로 가능
- CFTC 52주 히스토리 차트 (API 이미 연결됨, 26주 더미 → 실데이터 교체)
- 주간 COT 변화 알림 (Vercel Cron Job + 이메일/Slack)

### Phase 2 — 중기
- 구리 COT vs NVDA 실제 상관계수 계산
- COT Index 퍼센타일 실시간 계산 (현재 더미)

### Phase 3 — 장기
- 로그인 + 개인 포트폴리오 알림 설정
- 유료 티어: 상세 분석 리포트 PDF 출력
