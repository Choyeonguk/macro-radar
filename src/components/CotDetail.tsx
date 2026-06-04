'use client'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts'
import type { CotRecord, CommodityMeta, SpotPrice } from '@/types'
import { getCotHistory } from '@/data/commodities'

function fmt(n: number) {
  if (Math.abs(n) >= 1000000) return `${(n / 1000000).toFixed(2)}M`
  if (Math.abs(n) >= 1000) return `${(n / 1000).toFixed(1)}K`
  return String(n)
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-c-border bg-c-surface p-3 text-xs shadow-xl">
      <p className="mb-2 font-mono text-slate-500">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 py-0.5">
          <span className="h-1 w-3 rounded" style={{ background: p.color }} />
          <span className="text-slate-400">{p.name}</span>
          <span className="ml-2 font-mono font-medium text-slate-200">
            {typeof p.value === 'number' ? p.value.toFixed(p.dataKey === 'cotIndex' ? 0 : 2) : p.value}
          </span>
        </div>
      ))}
    </div>
  )
}

interface Props {
  meta: CommodityMeta
  cot: CotRecord | undefined
  spot: SpotPrice | undefined
}

export default function CotDetail({ meta, cot, spot }: Props) {
  const history = getCotHistory(meta.id)

  return (
    <div className="animate-[fadeUp_0.3s_ease-out] rounded-2xl border border-c-border bg-c-surface p-5">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ background: meta.color }} />
            <h3 className="font-mono text-sm font-medium text-slate-200">{meta.nameKo} ({meta.name})</h3>
          </div>
          <p className="mt-1 max-w-lg text-xs leading-relaxed text-slate-600">{meta.aiTheme}</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-xs text-slate-600">보고일</p>
          <p className="font-mono text-xs text-slate-400">{cot?.reportDate ?? '—'}</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { label: '헤지펀드 롱', value: fmt(cot?.ncLong ?? 0), color: '#fb923c' },
          { label: '헤지펀드 숏', value: fmt(cot?.ncShort ?? 0), color: '#f43f5e' },
          { label: 'Net 포지션', value: fmt(cot?.ncNet ?? 0), color: cot && cot.ncNet >= 0 ? '#fb923c' : '#22c55e' },
          { label: 'Open Interest', value: fmt(cot?.openInterest ?? 0), color: '#94a3b8' },
        ].map(s => (
          <div key={s.label} className="rounded-lg border border-c-border bg-c-card px-3 py-2.5">
            <p className="mb-1 font-mono text-[9px] text-slate-700 uppercase">{s.label}</p>
            <p className="font-mono text-base font-medium" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Chart: Net Positioning + Price overlay */}
      <div className="mb-2">
        <p className="mb-3 font-mono text-[10px] tracking-widest text-slate-700 uppercase">
          26주 COT Net 포지션 vs 현물가 (인덱스 100 기준)
        </p>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c2536" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: '#334155', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fill: '#334155', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} tickFormatter={v => v.toFixed(0)} />
              <YAxis yAxisId="right" orientation="right" tick={{ fill: '#334155', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} tickFormatter={v => v.toFixed(0)} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine yAxisId="left" y={0} stroke="#263044" strokeDasharray="4 4" />
              <Line yAxisId="left" type="monotone" dataKey="cotIndex" name="COT Index" stroke={meta.color} strokeWidth={2} dot={false} />
              <Line yAxisId="right" type="monotone" dataKey="price" name="현물가" stroke="#475569" strokeWidth={1.5} dot={false} strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Commercial vs Non-commercial split */}
      <div className="mt-4 rounded-lg border border-c-border bg-c-card p-3">
        <p className="mb-2 font-mono text-[9px] tracking-widest text-slate-700 uppercase">Smart Money vs Commercials</p>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="mb-1 text-[10px] text-slate-600">헤지펀드 (Non-Commercial)</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-c-muted overflow-hidden">
                <div className="h-full rounded-full bg-orange-500" style={{ width: `${cot ? (cot.ncLong / (cot.ncLong + cot.ncShort)) * 100 : 50}%` }} />
              </div>
              <span className="font-mono text-[10px] text-orange-400">
                {cot ? Math.round((cot.ncLong / (cot.ncLong + cot.ncShort)) * 100) : 50}% 롱
              </span>
            </div>
          </div>
          <div>
            <p className="mb-1 text-[10px] text-slate-600">실수요/헤지 (Commercial)</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-c-muted overflow-hidden">
                <div className="h-full rounded-full bg-c-teal" style={{ width: `${cot ? (cot.comLong / (cot.comLong + Math.abs(cot.comShort))) * 100 : 50}%` }} />
              </div>
              <span className="font-mono text-[10px] text-teal-400">
                {cot ? Math.round((cot.comLong / (cot.comLong + Math.abs(cot.comShort))) * 100) : 50}% 롱
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
