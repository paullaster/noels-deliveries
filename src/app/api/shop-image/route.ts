import { NextRequest, NextResponse } from 'next/server';
import { SHOP_BASE_URL } from '@/lib/format';

const ALLOWED_HOST = 'usc1.contabostorage.com';
const ALLOWED_PATH_PREFIX = '/noels-deliveries/';
const ALLOWED_WIDTHS = new Set(['384', '828']);

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get('url');
  const rawWidth = request.nextUrl.searchParams.get('w') ?? '828';

  if (!rawUrl) {
    return NextResponse.json({ error: 'Missing image url' }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return NextResponse.json({ error: 'Invalid image url' }, { status: 400 });
  }

  if (
    parsed.protocol !== 'https:' ||
    parsed.hostname !== ALLOWED_HOST ||
    !parsed.pathname.startsWith(ALLOWED_PATH_PREFIX)
  ) {
    return NextResponse.json({ error: 'Disallowed image source' }, { status: 403 });
  }

  const width = ALLOWED_WIDTHS.has(rawWidth) ? rawWidth : '828';
  const upstreamUrl = `${SHOP_BASE_URL}/_next/image?url=${encodeURIComponent(
    parsed.toString(),
  )}&w=${width}&q=75`;

  try {
    const upstream = await fetch(upstreamUrl, {
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 86400 },
    });

    const contentType = upstream.headers.get('content-type') ?? '';
    if (!upstream.ok || !contentType.startsWith('image/')) {
      return NextResponse.json(
        { error: 'Image unavailable upstream' },
        { status: 502 },
      );
    }

    const bytes = await upstream.arrayBuffer();
    return new NextResponse(bytes, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': 'inline',
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Upstream image request failed' },
      { status: 502 },
    );
  }
}
