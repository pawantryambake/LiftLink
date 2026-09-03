/**
 * @file cloudinaryService.js
 * @description Reusable Cloudinary image upload service.
 * Supports memory buffer streaming to Cloudinary with fallback data URI handling.
 */

const cloudinary = require('cloudinary').v2;

const cloudName = process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_NAME || '';
const apiKey = process.env.CLOUDINARY_API_KEY || process.env.CLOUDINARY_KEY || '';
const apiSecret = process.env.CLOUDINARY_API_SECRET || process.env.CLOUDINARY_SECRET || '';

const isCloudinaryConfigured = Boolean(cloudName && apiKey && apiSecret && !cloudName.includes('your_'));

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
}

/**
 * Upload a memory buffer image to Cloudinary (or generate fallback URL if offline)
 * @param {Buffer} buffer - File memory buffer
 * @param {string} folder - Destination folder (e.g. 'liftlink/avatars')
 * @returns {Promise<{ url: string, public_id: string }>}
 */
const uploadImage = (buffer, folder = 'liftlink/uploads') => {
  return new Promise((resolve, reject) => {
    if (!buffer) {
      return reject(new Error('No image file buffer provided.'));
    }

    if (isCloudinaryConfigured) {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
          allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
        },
        (error, result) => {
          if (error) {
            console.warn('Cloudinary upload warning, using fallback buffer URI:', error.message);
            const mimeType = 'image/png';
            const base64Data = buffer.toString('base64');
            const dataUri = `data:${mimeType};base64,${base64Data}`;
            return resolve({ url: dataUri, public_id: `fallback_${Date.now()}` });
          }
          return resolve({ url: result.secure_url, public_id: result.public_id });
        }
      );
      uploadStream.end(buffer);
    } else {
      // Clean fallback for development when Cloudinary API credentials are dummy/offline
      const base64Data = buffer.toString('base64');
      const dataUri = `data:image/png;base64,${base64Data}`;
      return resolve({ url: dataUri, public_id: `local_${Date.now()}` });
    }
  });
};

module.exports = {
  cloudinary,
  isCloudinaryConfigured,
  uploadImage,
};
