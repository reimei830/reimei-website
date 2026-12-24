const ADDRESS = '愛知県名古屋市中川区服部2丁目308'
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`

// 会社の住所。押すと Google マップが開く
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
