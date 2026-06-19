// This file is deprecated and has been moved to /api/generate-questions/route.ts
import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ error: 'Deprecated endpoint' }, { status: 410 });
}
