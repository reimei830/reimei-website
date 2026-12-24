const ADDRESS = '愛知県名古屋市中川区服部2丁目308'
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`株式会社黎明 ${ADDRESS}`)}`

// 会社の住所。押すと Google マップで会社の登録情報が開く（住所だけで検索すると建物が開くため、会社名を付ける）
export default function AddressLink() {
  return (
    <a
      href={MAP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${ADDRESS}（Google マップを新しいタブで開く）`}
      className="text-neon-blue hover:text-white transition-colors duration-200"
    >
      {ADDRESS}
    </a>
  )
}
