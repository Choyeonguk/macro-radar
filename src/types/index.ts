// src/types/index.ts

export interface CotRecord {
  commodity: string        // "GOLD" | "SILVER" | "COPPER" | ...
  reportDate: string       // "2026-05-27"
  // Non-commercial (헤지펀드/스펙)
  ncLong: number
  ncShort: number
  ncNet: number            // ncLong - ncShort
  ncNetChange: number      // 전주 대비 변화
  // Commercial (실수요/헤지)
  comLong: number
  comShort: number
  comNet: number
  // COT Index (역사적 퍼센타일 0~100)
  cotIndex: number
  // Open Interest
  openInterest: number
}

export interface CommodityMeta {
  id: string
  name: string
  nameKo: string
  cftcCode: string         // CFTC 공식 코드
  yfinanceTicker: string   // Yahoo Finance 현물/선물 티커
  color: string
  category: 'metals' | 'energy' | 'agriculture'
  aiTheme: string          // AI 인프라와의 연결고리 설명
  unit: string
}

export interface SpotPrice {
  ticker: string
  price: number
  changePercent: number    // 1일 변화율
  change1w: number         // 1주 변화율
  change1m: number         // 1개월 변화율
}

export interface SemiStock {
  ticker: string
  name: string
  nameKo: string
  price: number
  changePercent: number
  change1w: number
  marketCap: string
  category: 'gpu' | 'foundry' | 'memory' | 'equipment' | 'etf'
  color: string
}

export interface AiMomentumIndex {
  score: number            // 0~100
  label: string
  delta1d: number
  delta1w: number
  components: {
    name: string
    weight: number
    contribution: number
  }[]
}
