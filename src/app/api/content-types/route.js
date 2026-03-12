import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';

export async function GET() {
  try {
    const pool = getPool();
    const query = 'SELECT id, name FROM content_types ORDER BY name';
    const [rows] = await pool.execute(query);
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching content types:', error);
    return NextResponse.json({ error: 'Error al obtener tipos de contenido' }, { status: 500 });
  }
}
