import { NextResponse } from 'next/server';
import { fetchAllVagas } from '@techmap/api-client';

export const revalidate = 300;

export async function GET() {
  const result = await fetchAllVagas();
  return NextResponse.json(result);
}
