import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request) {
  const token = request.cookies.get('admin_token');
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const files = formData.getAll('files'); // Extract files from FormData

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No files uploaded' }, { status: 400 });
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    
    // Create uploads directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const uploadedUrls = [];

    for (const file of files) {
      if (typeof file === 'object' && file.name) {
        // Sanitize filename and add timestamp to prevent overwrites
        const ext = path.extname(file.name);
        const name = path.basename(file.name, ext).replace(/[^a-zA-Z0-9]/g, '_');
        const filename = `${name}_${Date.now()}${ext}`;
        const filePath = path.join(uploadDir, filename);

        // Convert File to Buffer and save
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        fs.writeFileSync(filePath, buffer);

        // Store the public URL
        uploadedUrls.push(`/uploads/${filename}`);
      }
    }

    return NextResponse.json({ urls: uploadedUrls });
  } catch (error) {
    console.error('Upload Error:', error);
    return NextResponse.json({ error: 'Failed to upload files' }, { status: 500 });
  }
}
