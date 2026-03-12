import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';

const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || 'https://stage-cdn-r.milenio.com/';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const type = searchParams.get('type') || 'all';
    const offset = parseInt(searchParams.get('offset') || '0', 10);

    const pool = getPool();
    let query = `
      SELECT 
        m.id,
        mv.title as name,
        m.provider_name,
        m.file_type as type,
        CASE 
          WHEN m.provider_name = 'camus.media.image_provider' THEN 
            CONCAT(
              '${IMAGE_BASE_URL}',
              'uploads/media/',
              DATE_FORMAT(mv.creation_date, '%Y/%m/%d/'),
              mv.provider_reference
            )
          ELSE 
            CONCAT(
              '${IMAGE_BASE_URL}',
              'uploads/media/',
              DATE_FORMAT(thumb.creation_date, '%Y/%m/%d/'),
              thumb.provider_reference
            )
        END as url
      FROM medias m 
      INNER JOIN media_versions mv ON m.published_version_id = mv.id
      LEFT JOIN media_versions thumb ON mv.thumbnail_id = thumb.id
      WHERE m.deleted = 0
    `;
    const params = [];

    if (search) {
      query += ' AND mv.title LIKE ?';
      params.push(`%${search}%`);
    }

    if (type && type !== 'all') {
      if (type === 'image') {
        query += ' AND m.file_type LIKE ?';
        params.push('image/%');
      } else if (type === 'video') {
        query += ' AND (m.file_type LIKE ? OR m.provider_name LIKE ?)';
        params.push('video/%', '%video%');
      }
    }

    query += ` ORDER BY m.published_date DESC LIMIT 50 OFFSET ${offset}`;

    const [rows] = await pool.execute(query, params);
    return NextResponse.json({ items: rows, offset, hasMore: rows.length === 50 });
  } catch (error) {
    console.error('Error fetching medias:', error);
    return NextResponse.json({ error: 'Error al obtener medias' }, { status: 500 });
  }
}
