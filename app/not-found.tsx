import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import EarthVideo from '@/components/EarthVideo'

export const metadata: Metadata = {
  title: 'ページが見つかりません',
  robots: { index: false },
}

const lineClass = 'text-white/80 text-lg sm:text-3xl md:text-5xl font-light leading-snug tracking-tight'

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      <EarthVideo />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-28 pb-12 sm:pb-16">
          <h1 className={`${lineClass} mb-1 sm:mb-2`}>お探しのページは</h1>
          <p className={`${lineClass} mb-8 sm:mb-12`}>宇宙の彼方へ消えてしまったようです :/</p>
          <div className="relative mb-8 sm:mb-12 w-full flex justify-center overflow-visible">
            <span className="four-oh-four text-[80px] sm:text-[140px] md:text-[200px] lg:text-[260px] font-black text-white leading-none tracking-tighter select-none">
              404
            </span>
          </div>
          <Link
            href="/"
            className="liquid-glass text-white text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] font-medium px-6 sm:px-8 py-3 sm:py-3.5 rounded-full uppercase"
          >
            トップページへ戻る
          </Link>
        </main>
        <Footer />
      </div>
    </div>
  )
}
