// src/app/api/cot/route.ts
// CFTC Socrata API — 무료, 인증 불필요
// 문서: https://publicreporting.cftc.gov/stories/s/r4w3-av2u

import { NextResponse } from 'next/server'
import { COMMODITIES, getFallbackCot } from '@/data/commodities'
import type { CotRecord } from '@/types'

const CFTC_BASE = 'https://publicreporting.cftc.gov/resource/jun7-fc8e.json'

// CFTC 컬럼명 (Legacy COT Futures Only)
interface CftcRow {
  market_and_exchange_names: string
  report_date_as_yyyy_mm_dd: string
  cftc_commodity_code: string
  noncomm_positions_long_all: string
  noncomm_positions_short_all: string
  comm_positions_long_all: string
  comm_positions_short_all: string
  open_interest_all: string
  change_in_noncomm_long_all?: string
  change_in_noncomm_short_all?: string
}

async function fetchCftcCommodity(cftcCode: string, limit = 52): Promise<CftcRow[]> {
  const url = new URL(CFTC_BASE)
  url.searchParams.set('$where', `cftc_commodity_code='${cftcCode}'`)
  url.searchParams.set('$order', 'report_date_as_yyyy_mm_dd DESC')
  url.searchParams.set('$limit', String(limit))

  const res = await fetch(url.toString(), {
    headers: { 'Accept': 'application/json' },
    next: { revalidate: 3600 * 6 }, // 6시간 캐시 (COT는 주간 데이터)
  })
  if (!res.ok) throw new Error(`CFTC ${cftcCode} HTTP ${res.status}`)
  return res.json()
}

function computeCotIndex(rows: CftcRow[]): number {
  // 52주 퍼센타일: 현재 Net을 52주 범위 내에서 백분위로 환산
  const nets = rows.map(r =>
    parseInt(r.noncomm_positions_long_all || '0') -
    parseInt(r.noncomm_positions_short_all || '0')
  )
  if (nets.length < 2) return 50
  const current = nets[0]
  const min = Math.min(...nets)
  const max = Math.max(...nets)
  if (max === min) return 50
  return Math.round(((current - min) / (max - min)) * 100)
}

export async function GET() {
  try {
    const results = await Promise.allSettled(
      COMMODITIES.map(async (c) => {
        const rows = await fetchCftcCommodity(c.cftcCode)
        if (!rows.length) throw new Error('empty')

        const latest = rows[0]
        const prev = rows[1]

        const ncLong = parseInt(latest.noncomm_positions_long_all || '0')
        const ncShort = parseInt(latest.noncomm_positions_short_all || '0')
        const ncNet = ncLong - ncShort

        const prevNcLong = parseInt(prev?.noncomm_positions_long_all || '0')
        const prevNcShort = parseInt(prev?.noncomm_positions_short_all || '0')
        const prevNet = prevNcLong - prevNcShort

        const comLong = parseInt(latest.comm_positions_long_all || '0')
        const comShort = parseInt(latest.comm_positions_short_all || '0')

        const record: CotRecord = {
          commodity: c.id,
          reportDate: latest.report_date_as_yyyy_mm_dd,
          ncLong, ncShort, ncNet,
          ncNetChange: ncNet - prevNet,
          comLong, comShort,
          comNet: comLong - comShort,
          cotIndex: computeCotIndex(rows),
          openInterest: parseInt(latest.open_interest_all || '0'),
        }
        return record
      })
    )

    const data: CotRecord[] = []
    let anyLive = false

    results.forEach((r, i) => {
      if (r.status === 'fulfilled') {
        data.push(r.value)
        anyLive = true
      } else {
        const fallback = getFallbackCot().find(f => f.commodity === COMMODITIES[i].id)
        if (fallback) data.push(fallback)
        console.warn(`[COT] ${COMMODITIES[i].id} fallback:`, r.reason?.message)
      }
    })

    return NextResponse.json({ source: anyLive ? 'live' : 'dummy', data })
  } catch (err) {
    console.error('[COT] full fallback:', err)
    return NextResponse.json({ source: 'dummy', data: getFallbackCot() })
  }
}
