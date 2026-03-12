import { writeFile, readFile } from 'fs/promises';
import path from 'path';

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'public', 'boardprueba.json');
    const data = await readFile(filePath, 'utf8');
    return Response.json(JSON.parse(data));
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const pageData = await request.json();
    const filePath = path.join(process.cwd(), 'public', 'boardprueba.json');
    
    const dataToSave = {
      id: pageData.id,
      title: pageData.title || 'Página sin título',
      modules: pageData.modules,
      skyscrapers: pageData.skyscrapers || {},
      createdAt: pageData.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await writeFile(filePath, JSON.stringify(dataToSave, null, 2), 'utf8');
    
    return Response.json({ success: true, page: dataToSave });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
