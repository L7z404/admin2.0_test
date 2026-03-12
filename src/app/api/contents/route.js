import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const type = searchParams.get('type') || 'all';
    const offset = parseInt(searchParams.get('offset') || '0', 10);

    const pool = getPool();
    let query = `
      SELECT 
        c.id,
        v.title,
        v.subtitle,
        v.summary,
        c.content_type_id as type,
        c.published_date as date,
        mv.provider_reference as image_path,
        mv.file_creation_date,
        '' as author,
        c.section_id as section
      FROM contents c 
      INNER JOIN versions v ON c.published_version_id = v.id
      LEFT JOIN media_versions mv ON v.thumbnail_id = mv.id
      WHERE c.deleted = 0 AND c.published_version_id IS NOT NULL
    `;
    const params = [];

    if (search) {
      query += ' AND v.title LIKE ?';
      params.push(`%${search}%`);
    }

    if (type && type !== 'all') {
      query += ' AND c.content_type_id = ?';
      params.push(type);
    }

    query += ` ORDER BY c.published_date DESC LIMIT 50 OFFSET ${offset}`;

    const [rows] = await pool.execute(query, params);
    
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || 'https://stage-cdn-r.milenio.com/';
    const processedRows = rows.map(row => {
      let imageUrl = null;
      if (row.image_path && row.file_creation_date) {
        const date = new Date(row.file_creation_date);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        imageUrl = `${baseUrl}uploads/media/${year}/${month}/${day}/${row.image_path}`;
      }
      return {
        ...row,
        image: imageUrl
      };
    });
    
    return NextResponse.json({ items: processedRows, offset, hasMore: processedRows.length === 50 });
  } catch (error) {
    console.error('Error fetching contents:', error);
    return NextResponse.json({ error: 'Error al obtener contenidos' }, { status: 500 });
  }
}
