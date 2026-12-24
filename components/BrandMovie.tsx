import FadeIn from './FadeIn'

// 黎明 CM（音あり）。再生を押すまで本体は読み込まない
export default function BrandMovie() {
  return (
    <section id="movie" className="py-20 bg-dark-bg relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-4">
              ブランドムービー
            </h2>
            <p className="text-xl text-gray-400">夜明けは、待つものじゃない。創るものだ。</p>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <video
            controls
            playsInline
            preload="none"
            poster="/videos/reimei-cm.jpg"
            src="/videos/reimei-cm.mp4"
            aria-label="株式会社黎明 ブランドムービー"
            className="w-full aspect-video rounded-2xl border border-white/10 bg-black shadow-2xl shadow-cyan-500/10"
          />
        </FadeIn>
      </div>
    </section>
  )
}
