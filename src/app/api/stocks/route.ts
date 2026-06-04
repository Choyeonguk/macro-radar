// src/app/api/stocks/route.ts
// Yahoo Finance v8 — 반도체 주식 + 코모디티 선물 현물가

import { NextResponse } from 'next/server'
import { SEMI_STOCKS, getFallbackSemiStocks } from '@/data/semiconductors'
import { COMMODITIES, getFallbackSpotPrices } from '@/data/commodities'
import type { SemiStock, SpotPrice } from '@/types'

const SEMI_TICKERS = SEMI_STOCKS.map(s => s.ticker)
const SPOT_TICKERS = COMMODITIES.map(c => c.yfinanceTicker)
const ALL_TICKERS = [...SEMI_TICKERS, ...SPOT_TICKERS]

interface YahooQuote {
  symbol: string
  shortName?: string
  regularMarketPrice?: number
  regularMarketChangePercent?: number
  regularMarketChange?: number
  fiftyTwoWeekHigh?: number
  fiftyTwoWeekLow?: number
}

async function fetchYahoo(tickers: string[]): Promise<YahooQuote[]> {
  const symbols = tickers.join(',')
  const url = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${symbols}&fields=regularMarketPrice,regularMarketChangePercent,shortName`
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MacroRadar/1.0)' },
    next: { revalidate: 60 }, // 1분 캐시
  })
  if (!res.ok) throw new Error(`Yahoo HTTP ${res.status}`)
  const json = await res.json()
  return json?.quoteResponse?.result ?? []
}

export async function GET() {
  try {
    const quotes = await fetchYahoo(ALL_TICKERS)
    const quoteMap = new Map(quotes.map(q => [q.symbol, q]))

    const semiData: SemiStock[] = SEMI_STOCKS.map(s => {
      const q = quoteMap.get(s.ticker)
      return {
        ...s,
        price: Math.round((q?.regularMarketPrice ?? 0) * 100) / 100,
        changePercent: Math.round((q?.regularMarketChangePercent ?? 0) * 100) / 100,
        change1w: 0, // Yahoo 무료 API에 주간 변화율 없음 → 추후 계산
      }
    })

    const spotData: SpotPrice[] = COMMODITIES.map(c => {
      const q = quoteMap.get(c.yfinanceTicker)
      return {
        ticker: c.yfinanceTicker,
        price: Math.round((q?.regularMarketPrice ?? 0) * 100) / 100,
        changePercent: Math.round((q?.regularMarketChangePercent ?? 0) * 100) / 100,
        change1w: 0,
        change1m: 0,
      }
    })

    const hasData = semiData.some(s => s.price > 0)
    if (!hasData) throw new Error('All prices zero — likely blocked')

    return NextResponse.json({ source: 'live', semi: semiData, spot: spotData })
  } catch (err) {
    console.warn('[stocks] fallback:', err)
    return NextResponse.json({
      source: 'dummy',
      semi: getFallbackSemiStocks(),
      spot: getFallbackSpotPrices(),
    })
  }
}
