'use client'

import Link from 'next/link'
import Logo from './Logo'
import EarthVideo from './EarthVideo'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-dark-bg">
      <EarthVideo />
      {/* 文字を読みやすくするための暗幕 */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Centered text content */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Logo size="large" />
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
          <span className="text-white">テクノロジーで</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            製造業の未来を
          </span>
          <br />
          <span className="text-white">創造する</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/80 mb-10 leading-relaxed">
          PLC設計と協働ロボット統合で
          <br className="md:hidden" />
          生産性向上を実現
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="px-8 py-4 rounded-full font-bold text-lg bg-gradient-to-r from-emerald-400 to-cyan-500 text-white hover:opacity-90 transition-all duration-300 transform hover:scale-105 text-center"
          >
            お問い合わせ
          </Link>
          <Link
            href="#services"
            className="liquid-glass px-8 py-4 rounded-full font-bold text-lg text-white transition-all duration-300 text-center"
          >
            サービス詳細
          </Link>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-bg-secondary to-transparent" />
    </section>
  )
}
