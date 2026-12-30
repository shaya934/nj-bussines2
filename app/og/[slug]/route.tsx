import { ImageResponse } from 'next/og'
import { getBusiness } from '@/lib/data'
import { SITE_NAME } from '@/lib/util'

const COLORS: Record<string, string> = { blue: '#2447e0', teal: '#0a7f78', orange: '#bd4d08', green: '#1f7a3d', pink: '#b02a77', red: '#cc3626' }

/** The picture shown when a page is shared by text, email or social media. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const b = slug === '_site' ? null : await getBusiness(slug)
  if (slug !== '_site' && !b?.published) return new Response('Not found', { status: 404 })
  const title = b?.name ?? 'Discover Local Businesses Across New Jersey'
  const line = b ? [b.categories[0]?.name, b.town && `${b.town}, NJ`].filter(Boolean).join('  ·  ') : 'All 21 counties'
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#ffd43b', color: '#1b2150' }}>
        <div style={{ display: 'flex' }}>
          {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ width: 100, height: 120, borderRadius: '0 0 50px 50px', background: i % 2 ? '#ffffff' : COLORS[b?.accent] ?? '#2447e0' }} />)}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center', padding: '0 72px' }}>
          <div style={{ display: 'flex', fontSize: title.length > 34 ? 68 : 88, lineHeight: 1.08, letterSpacing: -2 }}>{title}</div>
          <div style={{ display: 'flex', fontSize: 38, marginTop: 24 }}>{line}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, padding: '0 72px 48px' }}>{SITE_NAME}</div>
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400' } },
  )
}
