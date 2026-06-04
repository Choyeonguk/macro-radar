'use client'
import { useEffect, useState } from 'react'
import type { AiMomentumIndex } from '@/types'

function getZone(score: number) {
  if (score >= 80) return { label: '극단 강세', color: '#f43f5e' }
  if (score >= 60) return { label: '강세 모멘텀', color: '#fb923c' }
  if (score >= 40) return { label: '중립', color: '#94a3b8' }
  if (score >= 20) return { label: '약세 모멘텀', color: '#22c55e' }
  return { label: '극단 약세', color: '#00d4ff' }
}

export default function AiMomentumGauge({ data }: { data: AiMomentumIndex }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setTimeout(() => setMounted(true), 150) }, [])
  const { label, color } = getZone(data.score)

  // SVG needle angle: -90 (left) to +90 (right)
  const angle = (data.score / 100) * 180 - 90
  const rad = ((angle - 90) * Math.PI) / 180
  const nx = 110 + 72 * Math.cos(rad)
  const ny = 110 + 72 * Math.sin(rad)

  return (
    <div className="rounded-2xl border border-c-border bg-c-surface p-5">
      <p className="mb-3 font-mono text-[10px] tracking-widest text-slate-600 uppercase">AI 반도체 모멘텀 지수</p>

      <div className="flex items-center gap-6">
        {/* Gauge */}
        <div className="relative flex-shrink-0">
          <svg viewBox="0 0 220 120" width={200} height={110} aria-label={`AI 모멘텀 지수 ${data.score}`}>
            {[
              { s: -90, e: -54, c: '#22c55e' },
              { s: -54, e: -18, c: '#84cc16' },
              { s: -18, e:  18, c: '#94a3b8' },
              { s:  18, e:  54, c: '#fb923c' },
              { s:  54, e:  90, c: '#f43f5e' },
            ].map(({ s, e, c }, i) => {
              const r = 85; const cx = 110; const cy = 110
              const a1 = ((s - 90) * Math.PI) / 180
              const a2 = ((e - 90) * Math.PI) / 180
              return (
                <path key={i}
                  d={`M ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)}`}
                  fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" opacity={0.8}
                />
              )
            })}
            {mounted && (
              <g style={{ transformOrigin: '110px 110px', transform: `rotate(${angle}deg)`, transition: 'transform 1.1s cubic-bezier(0.34,1.56,0.64,1)' }}>
                <line x1="110" y1="110" x2="110" y2="32" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="110" cy="32" r="2.5" fill={color} />
              </g>
            )}
            <circle cx="110" cy="110" r="6" fill={color} />
            <circle cx="110" cy="110" r="3" fill="#0e1420" />
            <text x="110" y="102" textAnchor="middle" fontSize="22" fontWeight="500" fill={color} fontFamily="JetBrains Mono, monospace">{data.score}</text>
          </svg>
        </div>

        {/* Right info */}
        <div className="flex-1">
          <p className="mb-0.5 text-base font-medium" style={{ color }}>{label}</p>
          <div className="mb-3 flex gap-3">
            <span className="font-mono text-xs" style={{ color: data.delta1d >= 0 ? '#fb923c' : '#22c55e' }}>
              {data.delta1d >= 0 ? '▲' : '▼'} {Math.abs(data.delta1d).toFixed(1)} (1D)
            </span>
            <span className="font-mono text-xs" style={{ color: data.delta1w >= 0 ? '#fb923c' : '#22c55e' }}>
              {data.delta1w >= 0 ? '▲' : '▼'} {Math.abs(data.delta1w).toFixed(1)} (1W)
            </span>
          </div>
          {/* Components */}
          <div className="space-y-1.5">
            {data.components.map(c => (
              <div key={c.name}>
                <div className="mb-0.5 flex justify-between">
                  <span className="text-[10px] text-slate-600">{c.name}</span>
                  <span className="font-mono text-[10px] text-slate-500">{c.contribution.toFixed(1)}</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-c-muted">
                  <div className="h-full rounded-full bg-c-cyan/60" style={{ width: `${(c.contribution / 25) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
