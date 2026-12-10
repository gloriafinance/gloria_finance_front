/**
 * Prepares the member profile photo before uploading it to the public
 * registration endpoint: validates the accepted formats and size, then
 * downscales it to keep mobile uploads fast.
 */

export const MAX_PROFILE_PHOTO_BYTES = 25 * 1024 * 1024;

const ACCEPTED_PROFILE_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_PROFILE_PHOTO_DIMENSION = 1024;
const PROFILE_PHOTO_QUALITY = 0.85;

export type ProfilePhotoFailure = 'invalid-type' | 'too-large' | 'processing';

export class ProfilePhotoError extends Error {
  readonly reason: ProfilePhotoFailure;

  constructor(reason: ProfilePhotoFailure) {
    super(reason);
    this.name = 'ProfilePhotoError';
    this.reason = reason;
  }
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('PROFILE_PHOTO_LOAD_FAILED'));
    };

    image.src = objectUrl;
  });
}

async function compressToJpeg(file: File): Promise<Blob | null> {
  const image = await loadImage(file);
  const scale = Math.min(
    1,
    MAX_PROFILE_PHOTO_DIMENSION / Math.max(image.width, image.height)
  );
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext('2d');
  if (!context) return null;

  // JPEG has no transparency: paint white so PNG uploads do not turn black.
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, width, height);
  context.drawImage(image, 0, 0, width, height);

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => resolve(blob),
      'image/jpeg',
      PROFILE_PHOTO_QUALITY
    );
  });
}

/**
 * Validates and compresses the selected image. Falls back to the original file
 * when the browser cannot process it, as long as it already meets the limits.
 */
export async function prepareProfilePhoto(file: File): Promise<File> {
  const type = file.type.toLowerCase();

  if (!ACCEPTED_PROFILE_PHOTO_TYPES.includes(type)) {
    throw new ProfilePhotoError('invalid-type');
  }

  if (file.size > MAX_PROFILE_PHOTO_BYTES) {
    throw new ProfilePhotoError('too-large');
  }

  try {
    const compressed = await compressToJpeg(file);
    if (!compressed) return file;

    return new File([compressed], 'profile-photo.jpg', {
      type: 'image/jpeg',
      lastModified: Date.now(),
    });
  } catch {
    return file;
  }
}
