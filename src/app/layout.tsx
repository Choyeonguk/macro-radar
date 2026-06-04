import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Macro Radar — COT & AI Chip Monitor',
  description: 'CFTC COT 포지셔닝과 AI 반도체 모멘텀을 연결해 매크로 사이클을 읽는 트레이더 대시보드',
  keywords: ['COT', 'CFTC', '구리', '금', '반도체', 'NVDA', 'AI칩', '코모디티', '매크로'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
