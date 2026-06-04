// src/data/semiconductors.ts

import type { SemiStock, AiMomentumIndex } from '@/types'

export const SEMI_STOCKS: SemiStock[] = [
  { ticker: 'NVDA', name: 'NVIDIA',              nameKo: '엔비디아',          price: 0, changePercent: 0, change1w: 0, marketCap: '$3.1T', category: 'gpu',       color: '#22c55e' },
  { ticker: 'AMD',  name: 'AMD',                 nameKo: 'AMD',               price: 0, changePercent: 0, change1w: 0, marketCap: '$352B', category: 'gpu',       color: '#f43f5e' },
  { ticker: 'TSM',  name: 'TSMC',                nameKo: 'TSMC',              price: 0, changePercent: 0, change1w: 0, marketCap: '$894B', category: 'foundry',   color: '#00d4ff' },
  { ticker: 'ASML', name: 'ASML',                nameKo: 'ASML',              price: 0, changePercent: 0, change1w: 0, marketCap: '$318B', category: 'equipment', color: '#f5c842' },
  { ticker: 'MU',   name: 'Micron Technology',   nameKo: '마이크론',           price: 0, changePercent: 0, change1w: 0, marketCap: '$121B', category: 'memory',    color: '#a78bfa' },
  { ticker: 'AMAT', name: 'Applied Materials',   nameKo: '어플라이드 머티리얼즈', price: 0, changePercent: 0, change1w: 0, marketCap: '$196B', category: 'equipment', color: '#fb923c' },
  { ticker: 'INTC', name: 'Intel',               nameKo: '인텔',              price: 0, changePercent: 0, change1w: 0, marketCap: '$89B',  category: 'foundry',   color: '#3b82f6' },
  { ticker: 'SOXX', name: 'iShares Semi ETF',    nameKo: 'SOXX ETF',          price: 0, changePercent: 0, change1w: 0, marketCap: 'ETF',   category: 'etf',       color: '#2dd4bf' },
  { ticker: 'SMH',  name: 'VanEck Semi ETF',     nameKo: 'SMH ETF',           price: 0, changePercent: 0, change1w: 0, marketCap: 'ETF',   category: 'etf',       color: '#2dd4bf' },
]

export function getFallbackSemiStocks(): SemiStock[] {
  const prices: Record<string, { price: number; changePercent: number; change1w: number }> = {
    NVDA: { price: 1284.52, changePercent: 2.84,  change1w: 7.42  },
    AMD:  { price: 218.67,  changePercent: 1.89,  change1w: 4.82  },
    TSM:  { price: 182.34,  changePercent: 1.22,  change1w: 3.14  },
    ASML: { price: 812.44,  changePercent: 0.84,  change1w: 2.42  },
    MU:   { price: 154.88,  changePercent: 3.41,  change1w: 8.24  },
    AMAT: { price: 224.11,  changePercent: 0.56,  change1w: 1.84  },
    INTC: { price: 38.14,   changePercent: -0.74, change1w: -2.14 },
    SOXX: { price: 248.84,  changePercent: 1.84,  change1w: 4.24  },
    SMH:  { price: 284.22,  changePercent: 2.14,  change1w: 5.12  },
  }
  return SEMI_STOCKS.map(s => ({ ...s, ...prices[s.ticker] ?? {} }))
}

export function getFallbackMomentumIndex(): AiMomentumIndex {
  return {
    score: 74,
    label: '강세 모멘텀',
    delta1d: 2.1,
    delta1w: 6.8,
    components: [
      { name: 'NVDA 30일 모멘텀', weight: 0.30, contribution: 22.8 },
      { name: 'SOXX/SMH ETF 흐름', weight: 0.25, contribution: 18.4 },
      { name: '구리 COT 포지셔닝', weight: 0.20, contribution: 15.6 },
      { name: 'TSM+ASML 합산',    weight: 0.15, contribution: 10.2 },
      { name: '천연가스 역방향',   weight: 0.10, contribution: 7.0  },
    ],
  }
}

// 반도체 주가 히스토리 더미 (6개월 주간)
export function getSemiHistory(): { date: string; nvda: number; soxx: number; copper: number }[] {
  return [
    { date: '12월', nvda: 100, soxx: 100, copper: 100 },
    { date: '1월',  nvda: 108, soxx: 104, copper: 103 },
    { date: '2월',  nvda: 118, soxx: 109, copper: 107 },
    { date: '3월',  nvda: 112, soxx: 106, copper: 112 },
    { date: '4월',  nvda: 124, soxx: 114, copper: 118 },
    { date: '5월',  nvda: 138, soxx: 122, copper: 124 },
    { date: '6월',  nvda: 148, soxx: 128, copper: 129 },
  ]
}
