import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdminFromRequest } from '@/lib/auth';
import { uploadBuffer, deleteAsset, isCloudinaryConfigured } from '@/lib/cloudinary';

export async function POST(req: NextRequest) {
  try {
    const admin = getAuthenticatedAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized: Admin authentication required' }, { status: 401 });
    }

    const contentType = req.headers.get('content-type') || '';
    const folder = req.nextUrl.searchParams.get('folder') || 'portfolio';

    // 1. Handle Multipart Form Data (multiple or single files)
    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const uploadedFiles: {
        id: string;
        url: string;
        name: string;
        publicId: string;
        size?: number;
        source: 'cloudinary' | 'local';
      }[] = [];

      const entries = Array.from(formData.entries());
      for (const [, value] of entries) {
        if (value && typeof value === 'object' && 'arrayBuffer' in value) {
          const file = value as File;
          const buffer = Buffer.from(await file.arrayBuffer());
          const uploadResult = await uploadBuffer(buffer, file.name || 'image.jpg', folder);

          uploadedFiles.push({
            id: `media-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            url: uploadResult.url,
            name: file.name || 'upload.jpg',
            publicId: uploadResult.publicId,
            size: uploadResult.bytes || file.size,
            source: uploadResult.source,
          });
        }
      }

      const primary = uploadedFiles[0];

      return NextResponse.json({
        success: true,
        url: primary?.url || '',
        publicId: primary?.publicId || '',
        filename: primary?.name || '',
        files: uploadedFiles,
        count: uploadedFiles.length,
        cloudinaryActive: isCloudinaryConfigured(),
      });
    }

    // 2. Handle JSON Base64 or external URLs
    const body = await req.json();
    if (body.images && Array.isArray(body.images)) {
      const results: {
        id: string;
        url: string;
        publicId?: string;
        alt?: string;
        source?: string;
      }[] = [];

      for (const item of body.images) {
        if (typeof item === 'string' && item.startsWith('data:image/')) {
          const matches = item.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
          if (matches) {
            const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
            const buffer = Buffer.from(matches[2], 'base64');
            const uploadResult = await uploadBuffer(buffer, `uploaded_${Date.now()}.${ext}`, folder);

            results.push({
              id: `media-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
              url: uploadResult.url,
              publicId: uploadResult.publicId,
              source: uploadResult.source,
            });
          }
        } else if (typeof item === 'string' && (item.startsWith('http') || item.startsWith('/'))) {
          results.push({
            id: `media-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            url: item,
            publicId: item.includes('res.cloudinary.com') ? item.split('/').slice(-1)[0] : undefined,
          });
        } else if (typeof item === 'object' && item.url) {
          results.push(item);
        }
      }

      return NextResponse.json({
        success: true,
        url: results[0]?.url || '',
        files: results,
        count: results.length,
        cloudinaryActive: isCloudinaryConfigured(),
      });
    }

    // Single image base64 directly
    if (body.image && typeof body.image === 'string' && body.image.startsWith('data:image/')) {
      const matches = body.image.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
      if (matches) {
        const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
        const buffer = Buffer.from(matches[2], 'base64');
        const uploadResult = await uploadBuffer(buffer, `uploaded_${Date.now()}.${ext}`, folder);
        return NextResponse.json({
          success: true,
          url: uploadResult.url,
          publicId: uploadResult.publicId,
          files: [{ url: uploadResult.url, publicId: uploadResult.publicId, source: uploadResult.source }],
        });
      }
    }

    return NextResponse.json({ error: 'No files or images detected in upload payload' }, { status: 400 });
  } catch (error: any) {
    console.error('Upload handler error:', error);
    return NextResponse.json({ error: error.message || 'Failed to upload media' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const admin = getAuthenticatedAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized: Admin authentication required' }, { status: 401 });
    }

    const { publicId, url } = await req.json();
    const result = await deleteAsset(publicId, url);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Media delete error:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete asset' }, { status: 500 });
  }
}
