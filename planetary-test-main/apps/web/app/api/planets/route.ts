import { NextResponse } from 'next/server';

export async function GET() {
  const res = await fetch(
    'https://freehoroscopeapi.com/api/v1/planetary-positions?zodiac=tropical',
    { cache: 'no-store' }
  );
  if (!res.ok) {
    return NextResponse.json({ error: 'API error' }, { status: 500 });
  }
  const data = await res.json();
  return NextResponse.json(data);
}