import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import fs from 'fs';
import path from 'path';

// Lazy initialized Cloudinary instance
let isConfigured = false;

export function getCloudinaryClient() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (cloudName && apiKey && apiSecret) {
    if (!isConfigured) {
      cloudinary.config({
        cloud_name: cloudName,
        api_key: apiKey,
        api_secret: apiSecret,
        secure: true,
      });
      isConfigured = true;
    }
    return cloudinary;
  }
  return null;
}

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );
}

export interface UploadResult {
  url: string;
  publicId: string;
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  source: 'cloudinary' | 'local';
}

/**
 * Upload buffer directly to Cloudinary if credentials are configured,
 * or fallback gracefully to local persistent storage in /public/uploads.
 */
export async function uploadBuffer(
  buffer: Buffer,
  originalFilename: string,
  folder = 'portfolio'
): Promise<UploadResult> {
  const client = getCloudinaryClient();

  if (client) {
    return new Promise((resolve, reject) => {
      const cleanName = path.parse(originalFilename).name.replace(/[^a-zA-Z0-9_-]/g, '_');
      const publicId = `${folder}/${cleanName}_${Date.now()}`;

      const uploadStream = client.uploader.upload_stream(
        {
          public_id: publicId,
          resource_type: 'auto',
          overwrite: true,
        },
        (error, result?: UploadApiResponse) => {
          if (error || !result) {
            console.error('Cloudinary upload error, falling back to local:', error);
            // Fallback to local on upload error
            resolve(saveBufferLocally(buffer, originalFilename));
          } else {
            resolve({
              url: result.secure_url,
              publicId: result.public_id,
              format: result.format,
              width: result.width,
              height: result.height,
              bytes: result.bytes,
              source: 'cloudinary',
            });
          }
        }
      );

      uploadStream.end(buffer);
    });
  }

  // Fallback to local uploads directory when Cloudinary credentials are not yet set in .env
  return saveBufferLocally(buffer, originalFilename);
}

function saveBufferLocally(buffer: Buffer, originalFilename: string): UploadResult {
  const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const ext = path.extname(originalFilename) || '.png';
  const cleanName = path.parse(originalFilename).name.replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = `${Date.now()}_${cleanName}${ext}`;
  const filePath = path.join(uploadsDir, filename);

  fs.writeFileSync(filePath, buffer);

  return {
    url: `/uploads/${filename}`,
    publicId: `local_${filename}`,
    source: 'local',
  };
}

/**
 * Delete image from Cloudinary or local disk
 */
export async function deleteAsset(publicId?: string, url?: string): Promise<{ success: boolean; message?: string }> {
  if (!publicId && !url) {
    return { success: false, message: 'No public ID or URL provided' };
  }

  try {
    const client = getCloudinaryClient();

    // Check if it's a Cloudinary asset
    if (client && publicId && !publicId.startsWith('local_')) {
      const res = await client.uploader.destroy(publicId);
      return { success: res.result === 'ok' || res.result === 'not found' };
    }

    // Check if local file
    if (publicId?.startsWith('local_') || (url && url.startsWith('/uploads/'))) {
      const filename = publicId?.replace('local_', '') || path.basename(url || '');
      const filePath = path.join(process.cwd(), 'public', 'uploads', filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      return { success: true };
    }

    return { success: true };
  } catch (err: any) {
    console.error('Error deleting asset:', err);
    return { success: false, message: err.message || 'Deletion failed' };
  }
}

/**
 * Generates an optimized Cloudinary delivery URL with responsive transformations
 */
export function getOptimizedImageUrl(
  url: string,
  options: {
    width?: number;
    height?: number;
    quality?: string | number;
    crop?: string;
  } = {}
): string {
  if (!url) return '';
  if (!url.includes('res.cloudinary.com')) {
    return url;
  }

  try {
    const { width, height, quality = 'auto', crop = 'limit' } = options;
    const parts = url.split('/upload/');
    if (parts.length !== 2) return url;

    const transforms: string[] = ['f_auto', `q_${quality}`];
    if (width) transforms.push(`w_${width}`);
    if (height) transforms.push(`h_${height}`);
    if (crop) transforms.push(`c_${crop}`);

    return `${parts[0]}/upload/${transforms.join(',')}/${parts[1]}`;
  } catch {
    return url;
  }
}
