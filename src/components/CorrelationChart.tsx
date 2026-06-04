'use client'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import { getSemiHistory } from '@/data/semiconductors'

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-c-border bg-c-surface p-3 text-xs shadow-xl">
      <p className="mb-2 font-mono text-slate-500">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 py-0.5">
          <span className="h-1 w-3 rounded" style={{ background: p.color }} />
          <span className="text-slate-400">{p.name}</span>
          <span className="ml-2 font-mono text-slate-200">{p.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function CorrelationChart() {
  const data = getSemiHistory()

  return (
    <div className="rounded-2xl border border-c-border bg-c-surface p-5">
      <div className="mb-4">
        <p className="font-mono text-xs font-medium text-slate-300">구리 vs NVDA vs SOXX 상관관계</p>
        <p className="mt-0.5 text-xs text-slate-600">
          구리 COT 포지셔닝 상승 → 데이터센터 수요 선행 지표 → 반도체 주가 선행
        </p>
      </div>
      <div className="mb-3 flex gap-4">
        {[
          { color: '#fb923c', label: '구리 (AI 인프라 프록시)' },
          { color: '#22c55e', label: 'NVDA' },
          { color: '#00d4ff', label: 'SOXX ETF' },
        ].map(l => (
          <div key={l.label} className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 rounded-full" style={{ background: l.color }} />
            <span className="text-[10px] text-slate-600">{l.label}</span>
          </div>
        ))}
      </div>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1c2536" vertical={false} />
            <XAxis dataKey="date" tick={{ fill: '#334155', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#334155', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} domain={[90, 'auto']} tickFormatter={v => v.toFixed(0)} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="copper" name="구리" stroke="#fb923c" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="nvda" name="NVDA" stroke="#22c55e" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="soxx" name="SOXX" stroke="#00d4ff" strokeWidth={1.5} dot={false} strokeDasharray="5 3" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-right font-mono text-[9px] text-slate-800">인덱스 100 = 2025년 12월 기준</p>
    </div>
  )
}
