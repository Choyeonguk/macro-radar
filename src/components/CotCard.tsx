'use client'
import { useEffect, useState } from 'react'
import type { CotRecord, CommodityMeta, SpotPrice } from '@/types'

function cotLabel(idx: number): { label: string; color: string } {
  if (idx >= 80) return { label: '극단 매수', color: '#f43f5e' }
  if (idx >= 60) return { label: '순매수 우위', color: '#fb923c' }
  if (idx >= 40) return { label: '중립', color: '#94a3b8' }
  if (idx >= 20) return { label: '순매도 우위', color: '#22c55e' }
  return { label: '극단 매도', color: '#00d4ff' }
}

function formatNet(n: number) {
  const abs = Math.abs(n)
  const sign = n >= 0 ? '+' : '-'
  if (abs >= 1000) return `${sign}${(abs / 1000).toFixed(1)}K`
  return `${sign}${abs}`
}

interface Props {
  meta: CommodityMeta
  cot: CotRecord | undefined
  spot: SpotPrice | undefined
  onClick: () => void
  selected: boolean
}

export default function CotCard({ meta, cot, spot, onClick, selected }: Props) {
  const [visible, setVisible] = useState(false)
  useEffect(() => { setTimeout(() => setVisible(true), 80) }, [])

  const cotIdx = cot?.cotIndex ?? 50
  const { label, color } = cotLabel(cotIdx)
  const netChange = cot?.ncNetChange ?? 0
  const spotChange = spot?.changePercent ?? 0

  return (
    <button
      onClick={onClick}
      className={`hover-card w-full rounded-xl border p-4 text-left transition-all ${
        selected
          ? 'border-c-cyan/40 bg-c-surface shadow-[0_0_20px_rgba(0,212,255,0.06)]'
          : 'border-c-border bg-c-card'
      }`}
    >
      {/* Top row */}
      <div className="mb-3 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full flex-shrink-0" style={{ background: meta.color }} />
            <span className="font-mono text-xs font-medium text-slate-300">{meta.nameKo}</span>
          </div>
          <p className="mt-0.5 font-mono text-[10px] text-slate-700">{meta.name} · {meta.unit}</p>
        </div>
        <span
          className="rounded px-1.5 py-0.5 font-mono text-[9px]"
          style={{ color, background: `${color}14`, border: `1px solid ${color}30` }}
        >
          {label}
        </span>
      </div>

      {/* Spot price */}
      <div className="mb-3 flex items-baseline gap-2">
        <span className="font-mono text-lg font-medium text-slate-100">
          {spot?.price ? spot.price.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '—'}
        </span>
        <span
          className="font-mono text-xs"
          style={{ color: spotChange >= 0 ? '#22c55e' : '#f43f5e' }}
        >
          {spotChange >= 0 ? '▲' : '▼'} {Math.abs(spotChange).toFixed(2)}%
        </span>
      </div>

      {/* COT Index bar */}
      <div className="mb-2">
        <div className="mb-1 flex items-center justify-between">
          <span className="font-mono text-[9px] text-slate-700 uppercase">COT Index</span>
          <span className="font-mono text-xs font-medium" style={{ color }}>{cotIdx}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-c-muted">
          <div
            className="cot-bar h-full rounded-full"
            style={{
              width: visible ? `${cotIdx}%` : '0%',
              background: `linear-gradient(90deg, #22c55e, ${color})`,
              transition: 'width 0.8s cubic-bezier(0.22,1,0.36,1)',
            }}
          />
        </div>
      </div>

      {/* Net change */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] text-slate-700">헤지펀드 Net 변화</span>
        <span
          className="font-mono text-[10px] font-medium"
          style={{ color: netChange >= 0 ? '#fb923c' : '#22c55e' }}
        >
          {formatNet(netChange)} 계약
        </span>
      </div>
    </button>
  )
}
