'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AddressLink from './AddressLink'

const columns = [
  {
    title: '事業内容',
    links: [
      { href: '/#services', label: 'サービス' },
      { href: '/#achievements', label: '実績' },
      { href: '/#company', label: '会社概要' },
    ],
  },
  {
    title: 'コラム',
    links: [
      { href: '/columns', label: 'コラム一覧' },
      { href: '/columns/kigyo-junbi-matome', label: '起業準備まとめ' },
      { href: '/columns/houjin-setsuritsu-guide', label: '法人設立ガイド' },
      { href: '/columns/kaikei-soft-hikaku', label: '会計ソフト比較' },
    ],
  },
  {
    title: 'ツール・サポート',
    links: [
      { href: '/taxsim', label: '法人税シミュレーター' },
      { href: '/contact', label: 'お問い合わせ' },
      { href: '/privacy', label: 'プライバシーポリシー' },
    ],
  },
  {
    title: '会社情報',
    items: ['株式会社黎明', '〒454-0976', <AddressLink key="address" />, '営業時間: 9:00〜18:00'],
  },
]

const titleClass = 'text-white text-[10px] sm:text-xs font-bold tracking-[0.15em] mb-3 sm:mb-4'
const linkClass = 'text-white/50 hover:text-white/80 text-[10px] sm:text-xs transition-colors duration-200'

export default function Footer() {
  return (
    <footer className="relative z-10 px-4 sm:px-6 md:px-12 lg:px-16 pb-8 sm:pb-10 pt-10 sm:pt-16">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8 lg:gap-6">
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className={titleClass}>{col.title}</h3>
            <ul className="space-y-2 sm:space-y-2.5">
              {col.links?.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              {col.items?.map((item, i) => (
                <li key={i} className="text-white/50 text-[10px] sm:text-xs">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="col-span-2 lg:col-span-2">
          <h3 className={titleClass}>お問い合わせ</h3>
          <p className="text-white/50 text-[10px] sm:text-xs mb-4 max-w-sm">
            PLC設計・協働ロボット導入のご相談はお気軽にどうぞ。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-cyan-500 text-white text-xs sm:text-sm font-bold tracking-wider px-6 py-2.5 rounded-md hover:opacity-90 transition-opacity duration-200"
          >
            お問い合わせフォーム
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 年は見ている人のブラウザで決める（ビルド時の年で固まらないように） */}
      <p className="mt-10 text-center text-white/30 text-[10px] sm:text-xs" suppressHydrationWarning>
        &copy; 2020-{new Date().getFullYear()} 株式会社黎明 (Reimei Inc.) All rights reserved.
      </p>
    </footer>
  )
}
