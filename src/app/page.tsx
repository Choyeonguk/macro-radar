'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import CotCard from '@/components/CotCard'
import CotDetail from '@/components/CotDetail'
import AiMomentumGauge from '@/components/AiMomentumGauge'
import SemiStockGrid from '@/components/SemiStockGrid'
import CorrelationChart from '@/components/CorrelationChart'

import { COMMODITIES } from '@/data/commodities'
import { getFallbackCot, getFallbackSpotPrices } from '@/data/commodities'
import { getFallbackSemiStocks, getFallbackMomentumIndex } from '@/data/semiconductors'

import type { CotRecord, SpotPrice, SemiStock, AiMomentumIndex } from '@/types'

type Tab = 'cot' | 'semi'

export default function Home() {
  const [tab, setTab] = useState<Tab>('cot')
  const [selectedCommodity, setSelectedCommodity] = useState<string>('copper')

  // COT data
  const [cotData, setCotData] = useState<CotRecord[]>(getFallbackCot())
  const [spotData, setSpotData] = useState<SpotPrice[]>(getFallbackSpotPrices())
  const [cotSource, setCotSource] = useState<string>('dummy')

  // Semi data
  const [semiData, setSemiData] = useState<SemiStock[]>(getFallbackSemiStocks())
  const [momentum, setMomentum] = useState<AiMomentumIndex>(getFallbackMomentumIndex())
  const [semiSource, setSemiSource] = useState<string>('dummy')

  const [lastUpdate, setLastUpdate] = useState('')

  useEffect(() => {
    // Fetch COT
    fetch('/api/cot')
      .then(r => r.json())
      .then(json => {
        setCotData(json.data)
        setCotSource(json.source)
        setLastUpdate(new Date().toLocaleTimeString('ko-KR', { hour12: false }))
      })
      .catch(() => {})

    // Fetch stocks + spot
    fetch('/api/stocks')
      .then(r => r.json())
      .then(json => {
        setSpotData(json.spot)
        setSemiData(json.semi)
        setSemiSource(json.source)
        setLastUpdate(new Date().toLocaleTimeString('ko-KR', { hour12: false }))
      })
      .catch(() => {})
  }, [])

  const selectedMeta = COMMODITIES.find(c => c.id === selectedCommodity)!
  const selectedCot = cotData.find(c => c.commodity === selectedCommodity)
  const selectedSpot = spotData.find(s => s.ticker === selectedMeta.yfinanceTicker)

  // COT index 평균 → macro heat score
  const avgCotIndex = Math.round(cotData.reduce((a, c) => a + c.cotIndex, 0) / cotData.length)

  return (
    <>
      <div className="scanline" aria-hidden="true" />
      <Header />

      <main className="mx-auto max-w-screen-xl px-4 pb-16 pt-6 sm:px-6">

        {/* ── Macro Heat Bar ───────────────────────────────── */}
        <div className="mb-6 rounded-2xl border border-c-border bg-c-surface p-4">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <p className="mb-0.5 font-mono text-[9px] tracking-widest text-slate-700 uppercase">AI 인프라 코모디티 종합 열기</p>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-3xl font-medium" style={{ color: avgCotIndex >= 60 ? '#f43f5e' : avgCotIndex >= 40 ? '#fb923c' : '#22c55e' }}>
                  {avgCotIndex}
                </span>
                <span className="font-mono text-sm text-slate-600">/ 100</span>
                <span className="font-mono text-xs text-slate-500">
                  {avgCotIndex >= 70 ? '과열 — 포지션 누적 극단' : avgCotIndex >= 50 ? '상승 편향' : '중립 ~ 약세'}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {COMMODITIES.map(c => {
                const cot = cotData.find(d => d.commodity === c.id)
                const idx = cot?.cotIndex ?? 50
                return (
                  <button
                    key={c.id}
                    onClick={() => { setSelectedCommodity(c.id); setTab('cot') }}
                    className="flex items-center gap-1.5 rounded-full border border-c-border px-3 py-1 transition hover:border-c-cyan/30"
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />
                    <span className="font-mono text-[10px] text-slate-500">{c.nameKo}</span>
                    <span className="font-mono text-[10px] font-medium" style={{
                      color: idx >= 70 ? '#f43f5e' : idx >= 50 ? '#fb923c' : '#22c55e'
                    }}>{idx}</span>
                  </button>
                )
              })}
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="font-mono text-[9px] text-slate-800">
                COT: {cotSource === 'live' ? '✓ CFTC 실데이터' : '데모'}
                {' · '}
                주가: {semiSource === 'live' ? '✓ Yahoo Finance' : '데모'}
              </span>
            </div>
          </div>
        </div>

        {/* ── Tabs ─────────────────────────────────────────── */}
        <div className="mb-5 border-b border-c-border">
          <div className="flex gap-0">
            {([
              { id: 'cot',  label: 'Commodities COT',      sub: 'CFTC 포지셔닝' },
              { id: 'semi', label: 'AI Semiconductors',    sub: '주가·모멘텀' },
            ] as { id: Tab; label: string; sub: string }[]).map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative px-5 py-3 text-left transition-colors ${
                  tab === t.id ? 'tab-active' : ''
                }`}
              >
                <p className={`font-mono text-sm font-medium ${tab === t.id ? 'text-c-cyan' : 'text-slate-600 hover:text-slate-400'}`}>
                  {t.label}
                </p>
                <p className="font-mono text-[9px] text-slate-700">{t.sub}</p>
              </button>
            ))}
          </div>
        </div>

        {/* ── COT Tab ──────────────────────────────────────── */}
        {tab === 'cot' && (
          <div className="animate-[fadeUp_0.3s_ease-out]">
            <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {COMMODITIES.map(meta => (
                <CotCard
                  key={meta.id}
                  meta={meta}
                  cot={cotData.find(c => c.commodity === meta.id)}
                  spot={spotData.find(s => s.ticker === meta.yfinanceTicker)}
                  onClick={() => setSelectedCommodity(meta.id)}
                  selected={selectedCommodity === meta.id}
                />
              ))}
            </div>

            <CotDetail
              meta={selectedMeta}
              cot={selectedCot}
              spot={selectedSpot}
            />

            {/* AI 테마 설명 */}
            <div className="mt-4 rounded-xl border border-c-border bg-c-card p-4">
              <p className="mb-3 font-mono text-[9px] tracking-widest text-slate-700 uppercase">AI 인프라 사이클 · 코모디티 연결 지도</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {COMMODITIES.map(c => (
                  <div key={c.id} className="flex gap-2.5">
                    <span className="mt-0.5 h-2 w-2 flex-shrink-0 rounded-full" style={{ background: c.color }} />
                    <div>
                      <p className="text-xs font-medium text-slate-400">{c.nameKo}</p>
                      <p className="text-[10px] leading-relaxed text-slate-700">{c.aiTheme}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── AI Semi Tab ───────────────────────────────────── */}
        {tab === 'semi' && (
          <div className="animate-[fadeUp_0.3s_ease-out] space-y-4">
            <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
              <CorrelationChart />
              <AiMomentumGauge data={momentum} />
            </div>
            <div className="rounded-2xl border border-c-border bg-c-surface p-5">
              <p className="mb-4 font-mono text-[10px] tracking-widest text-slate-600 uppercase">반도체 주식 · ETF</p>
              <SemiStockGrid stocks={semiData} source={semiSource} />
            </div>

            {/* Insight cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  title: '구리 → 반도체 선행 지표',
                  body: '구리 COT 순매수 포지션 증가는 평균 6~8주 후 반도체 장비주 상승과 상관관계. 현재 구리 COT Index 78 — 강한 매수 신호.',
                  color: '#fb923c',
                },
                {
                  title: '은 산업 수요 사이클',
                  body: '태양광 + 반도체 접합재 수요가 은 산업 소비의 58%. AI 데이터센터 전력 확장 → 태양광 수요 → 은 수요 연쇄.',
                  color: '#94a3b8',
                },
                {
                  title: '천연가스 · 전력 비용',
                  body: 'AI 추론 서버 1대 연간 전력 소비 ≈ 10kW. 미국 데이터센터 전력 수요 2030년까지 +160% 전망. 가스 가격이 AI 운영비 핵심.',
                  color: '#2dd4bf',
                },
              ].map(card => (
                <div key={card.title} className="hover-card rounded-xl border border-c-border bg-c-card p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: card.color }} />
                    <p className="text-xs font-medium text-slate-300">{card.title}</p>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-600">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="mt-8 text-center font-mono text-[9px] text-slate-800">
          ※ COT 데이터는 CFTC 주간 리포트(화요일 기준 금요일 공개) 기준입니다.
          주가 데이터는 Yahoo Finance API를 통해 수집되며 최대 15분 지연될 수 있습니다.
          본 대시보드는 투자 권유가 아닙니다.
        </p>
      </main>
    </>
  )
}
