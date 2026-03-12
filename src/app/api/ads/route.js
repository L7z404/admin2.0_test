import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const offset = parseInt(searchParams.get('offset') || '0', 10);

    const pool = getPool();

    // Cargar entornos una vez
    const [envRows] = await pool.execute('SELECT id, enviroment_name, enviroment_code FROM ad_enviroments');

    let query = 'SELECT a.id, a.name, a.name_code, t.type as ad_type FROM ads a LEFT JOIN ad_types t ON a.ad_type_id = t.id WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND (name LIKE ? OR name_code LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ` ORDER BY name ASC LIMIT 50 OFFSET ${offset}`;

    const [rows] = await pool.execute(query, params);

    // Construir códigos por plataforma para cada ad
    const items = rows.map(ad => {
      const codes = {};
      envRows.forEach(env => {
        codes[env.enviroment_name] = `${env.enviroment_code}${ad.name_code}`;
      });
      return { id: ad.id, name: ad.name, name_code: ad.name_code, ad_type: ad.ad_type || null, codes };
    });

    return NextResponse.json({ items, offset, hasMore: rows.length === 50 });
  } catch (error) {
    console.error('Error fetching ads:', error);
    return NextResponse.json({ error: 'Error al obtener anuncios' }, { status: 500 });
  }
}
