'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/#services', label: '事業内容' },
  { href: '/#achievements', label: '実績' },
  { href: '/#company', label: '会社概要' },
  { href: '/columns', label: 'コラム' },
  { href: '/taxsim', label: '法人税シミュレーター' },
]

const ctaClass =
  'inline-flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-cyan-500 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity duration-200'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [menuVisible, setMenuVisible] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // マウント後の次フレームで表示状態にしてアニメーションさせる
  useEffect(() => {
    if (!mobileMenuOpen) return
    const id = requestAnimationFrame(() => setMenuVisible(true))
    return () => cancelAnimationFrame(id)
  }, [mobileMenuOpen])

  const closeMenu = () => {
    setMenuVisible(false)
    closeTimer.current = setTimeout(() => setMobileMenuOpen(false), 500)
  }
  const openMenu = () => {
    // 閉じている途中で開き直したときに、閉じる予約が後から効かないようにする
    clearTimeout(closeTimer.current)
    if (mobileMenuOpen) setMenuVisible(true)
    else setMobileMenuOpen(true)
  }
  const toggleMenu = () => (menuVisible ? closeMenu() : openMenu())

  const stagger = (i: number) => ({
    transitionDelay: menuVisible ? `${350 + i * 50}ms` : '0ms',
  })
  const itemAnim = `transition-all duration-[400ms] ease-out ${
    menuVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
  }`

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        isScrolled && !mobileMenuOpen
          ? 'bg-dark-bg/70 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="flex items-center justify-between h-16 px-6 md:px-12 lg:px-16">
        <Link
          href="/"
          onClick={(e) => {
            if (window.location.pathname === '/') {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
            if (mobileMenuOpen) closeMenu()
          }}
          className="flex items-baseline gap-2"
        >
          <span className="text-white text-xl font-bold tracking-wider">REIMEI</span>
          <span className="text-white/60 text-xs">株式会社黎明</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/80 hover:text-white text-sm tracking-wide transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/contact" className={`hidden lg:inline-flex ${ctaClass}`}>
          お問い合わせ
          <ArrowRight className="w-4 h-4" />
        </Link>

        <button
          className="lg:hidden relative z-[60] w-10 h-10 flex items-center justify-center text-white"
          onClick={toggleMenu}
          aria-label={mobileMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={mobileMenuOpen}
        >
          <Menu
            className={`absolute w-6 h-6 transition-all duration-300 ${
              menuVisible ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
            }`}
          />
          <X
            className={`absolute w-6 h-6 transition-all duration-300 ${
              menuVisible ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
            }`}
          />
        </button>
      </nav>

      {mobileMenuOpen && (
        <>
          <div
            className={`lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-md transition-opacity duration-[400ms] ${
              menuVisible ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={closeMenu}
          />
          <div className="lg:hidden absolute left-0 right-0 top-16 z-50">
            <div className="absolute inset-0 backdrop-blur-xl rounded-b-2xl" />
            <div className="relative z-10 flex flex-col items-center gap-6 py-10">
              {navLinks.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  style={stagger(i)}
                  className={`text-lg sm:text-xl font-light tracking-[0.08em] text-white/80 hover:text-white ${itemAnim}`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={closeMenu}
                style={stagger(navLinks.length)}
                className={`${ctaClass} ${itemAnim}`}
              >
                お問い合わせ
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  )
}
