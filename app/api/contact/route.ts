// 問い合わせフォームの送信先。サーバーから Google フォームへ送り、届いたかどうかを確かめて返す
// （ブラウザから直接送ると no-cors で結果が読めず、失敗しても「送信完了」になっていた）
const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdODVIxWGG7EZCNGArt1RyWdyYLkFwjpSJ2uqvax_BRrDE-BA/formResponse'

const FIELDS = {
  company: { entry: 'entry.671155879', required: true, max: 200 },
  name: { entry: 'entry.2070172825', required: true, max: 100 },
  email: { entry: 'entry.363465358', required: true, max: 254 },
  phone: { entry: 'entry.1589760849', required: false, max: 30 },
  message: { entry: 'entry.1808589645', required: true, max: 5000 },
} as const

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') {
    return Response.json({ ok: false }, { status: 400 })
  }

  const form = new URLSearchParams()
  for (const [key, f] of Object.entries(FIELDS)) {
    const raw = (body as Record<string, unknown>)[key]
    const value = typeof raw === 'string' ? raw.trim() : ''
    if ((f.required && !value) || value.length > f.max) {
      return Response.json({ ok: false }, { status: 400 })
    }
    form.set(f.entry, value)
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.get(FIELDS.email.entry)!)) {
    return Response.json({ ok: false }, { status: 400 })
  }

  try {
    const res = await fetch(GOOGLE_FORM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
    })
    // 受付を止めたフォームは closedform へ転送されるので、それも失敗として扱う
    if (!res.ok || res.url.includes('closedform')) {
      console.error('Google Form rejected contact:', res.status, res.url)
      return Response.json({ ok: false }, { status: 502 })
    }
  } catch (error) {
    console.error('Google Form request failed:', error)
    return Response.json({ ok: false }, { status: 502 })
  }

  return Response.json({ ok: true })
}
