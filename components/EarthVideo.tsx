// shortcut: 動画は外部 CloudFront に直リンク。消えたら public/ に置いて差し替える
const SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4'

export default function EarthVideo() {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      aria-hidden="true"
      className="absolute inset-0 w-full h-full object-cover"
      src={SRC}
    />
  )
}
