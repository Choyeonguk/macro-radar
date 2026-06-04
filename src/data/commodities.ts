// src/data/commodities.ts
// AI 인프라 사이클과 직결된 코모디티 메타데이터 + 폴백 더미 데이터

import type { CommodityMeta, CotRecord, SpotPrice } from '@/types'

// ── 코모디티 메타 ─────────────────────────────────────────
export const COMMODITIES: CommodityMeta[] = [
  {
    id: 'copper',
    name: 'Copper',
    nameKo: '구리',
    cftcCode: '085692',       // CFTC: Copper-Grade #1
    yfinanceTicker: 'HG=F',
    color: '#fb923c',
    category: 'metals',
    aiTheme: '데이터센터 전력망·서버 배선·EV 충전 인프라 핵심 금속. AI 붐 = 구리 수요 직결',
    unit: '$/lb',
  },
  {
    id: 'silver',
    name: 'Silver',
    nameKo: '은',
    cftcCode: '084691',
    yfinanceTicker: 'SI=F',
    color: '#94a3b8',
    category: 'metals',
    aiTheme: '반도체 접합재·태양광 패널(AI 전력용) 핵심 소재. 산업 수요 비중 60% 이상',
    unit: '$/oz',
  },
  {
    id: 'gold',
    name: 'Gold',
    nameKo: '금',
    cftcCode: '088691',
    yfinanceTicker: 'GC=F',
    color: '#f5c842',
    category: 'metals',
    aiTheme: '리스크온/오프 바로미터. 기관 포지션 극단값 → 반도체 사이클 환경 판단',
    unit: '$/oz',
  },
  {
    id: 'palladium',
    name: 'Palladium',
    nameKo: '팔라듐',
    cftcCode: '075651',
    yfinanceTicker: 'PA=F',
    color: '#a78bfa',
    category: 'metals',
    aiTheme: '자동차 반도체 ECU·촉매 핵심 소재. 차량용 칩 수요 프록시',
    unit: '$/oz',
  },
  {
    id: 'natgas',
    name: 'Natural Gas',
    nameKo: '천연가스',
    cftcCode: '023651',
    yfinanceTicker: 'NG=F',
    color: '#2dd4bf',
    category: 'energy',
    aiTheme: '데이터센터 전력 비용 직결. AI 추론 서버 1대당 연간 전력 = 일반 서버 10배',
    unit: '$/MMBtu',
  },
  {
    id: 'wti',
    name: 'Crude Oil (WTI)',
    nameKo: 'WTI 원유',
    cftcCode: '067651',
    yfinanceTicker: 'CL=F',
    color: '#f43f5e',
    category: 'energy',
    aiTheme: '글로벌 매크로 리스크온/오프 지표. 에너지 비용 상승 → AI 운영비 압박',
    unit: '$/bbl',
  },
]

// ── CFTC COT 폴백 더미 (API 실패 시) ─────────────────────
// 실제 CFTC API: https://publicreporting.cftc.gov/api/
// 엔드포인트: /FinancialFuturesOnly_COT_Legacy?$where=cftc_commodity_code='XXXXX'&$order=report_date_as_yyyy_mm_dd DESC&$limit=52
export function getFallbackCot(): CotRecord[] {
  return [
    { commodity: 'copper',   reportDate: '2026-05-27', ncLong: 82400, ncShort: 31200, ncNet: 51200,  ncNetChange: +3800,  comLong: 45600, comShort: 98400, comNet: -52800, cotIndex: 78, openInterest: 198400 },
    { commodity: 'silver',   reportDate: '2026-05-27', ncLong: 54200, ncShort: 18600, ncNet: 35600,  ncNetChange: +1200,  comLong: 32400, comShort: 72100, comNet: -39700, cotIndex: 71, openInterest: 142800 },
    { commodity: 'gold',     reportDate: '2026-05-27', ncLong: 198400,ncShort: 42100, ncNet: 156300, ncNetChange: +8400,  comLong: 88200, comShort: 248600,comNet: -160400,cotIndex: 84, openInterest: 512000 },
    { commodity: 'palladium',reportDate: '2026-05-27', ncLong: 8400,  ncShort: 6200,  ncNet: 2200,   ncNetChange: -400,   comLong: 12400, comShort: 14200, comNet: -1800,  cotIndex: 38, openInterest: 28400 },
    { commodity: 'natgas',   reportDate: '2026-05-27', ncLong: 142600,ncShort: 198400,ncNet: -55800, ncNetChange: -4200,  comLong: 284200,comShort: 198400,comNet: 85800,  cotIndex: 22, openInterest: 1284000 },
    { commodity: 'wti',      reportDate: '2026-05-27', ncLong: 312400,ncShort: 142100,ncNet: 170300, ncNetChange: -12400, comLong: 682400,comShort: 824100,comNet: -141700,cotIndex: 44, openInterest: 2142000 },
  ]
}

// ── 현물가 폴백 더미 ─────────────────────────────────────
export function getFallbackSpotPrices(): SpotPrice[] {
  return [
    { ticker: 'HG=F', price: 4.82,    changePercent: 1.24,  change1w: 3.41,  change1m: 8.92  },
    { ticker: 'SI=F', price: 31.84,   changePercent: 0.82,  change1w: 2.14,  change1m: 6.44  },
    { ticker: 'GC=F', price: 3284.40, changePercent: 0.44,  change1w: 1.82,  change1m: 4.22  },
    { ticker: 'PA=F', price: 1042.00, changePercent: -0.34, change1w: -1.24, change1m: -3.84 },
    { ticker: 'NG=F', price: 3.84,    changePercent: -1.42, change1w: -4.22, change1m: 2.14  },
    { ticker: 'CL=F', price: 78.42,   changePercent: -0.64, change1w: -2.84, change1m: -1.42 },
  ]
}

// ── COT 히스토리 더미 (차트용 26주) ─────────────────────
export function getCotHistory(commodityId: string): { date: string; net: number; cotIndex: number; price: number }[] {
  const bases: Record<string, { net: number; price: number }> = {
    copper:    { net: 38000,  price: 4.24 },
    silver:    { net: 28000,  price: 28.40 },
    gold:      { net: 124000, price: 2980.0 },
    palladium: { net: 3200,   price: 1084.0 },
    natgas:    { net: -72000, price: 3.24 },
    wti:       { net: 142000, price: 82.40 },
  }
  const base = bases[commodityId] ?? { net: 10000, price: 100 }
  return Array.from({ length: 26 }, (_, i) => {
    const noise = (Math.sin(i * 0.8 + commodityId.length) * 0.4 + (Math.random() - 0.5) * 0.2)
    const netVal = Math.round(base.net * (1 + noise * 0.6))
    const maxNet = Math.abs(base.net) * 2
    const cotIdx = Math.round(((netVal + maxNet) / (maxNet * 2)) * 100)
    const priceVal = parseFloat((base.price * (1 + noise * 0.15)).toFixed(2))
    const d = new Date('2025-12-02')
    d.setDate(d.getDate() + i * 7)
    return {
      date: d.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' }),
      net: netVal,
      cotIndex: Math.max(0, Math.min(100, cotIdx)),
      price: priceVal,
    }
  })
}
