import type { Metadata } from 'next'
import './globals.css'
import { companyInfo } from '@/config/company'

export const metadata: Metadata = {
  title: companyInfo.name,
  description: companyInfo.description,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}

