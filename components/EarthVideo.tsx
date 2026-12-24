// 黎明 CM の背景用（音なし）。トップのヒーローと 404 の背景
export default function EarthVideo() {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      aria-hidden="true"
      className="absolute inset-0 w-full h-full object-cover"
      src="/videos/reimei-bg.mp4"
      poster="/videos/reimei-bg.jpg"
    />
  )
}
