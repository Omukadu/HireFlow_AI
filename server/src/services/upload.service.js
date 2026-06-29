import cloudinary from "../config/cloudinary.js";

const isDummy =
  !process.env.CLOUDINARY_CLOUD_NAME ||
  process.env.CLOUDINARY_CLOUD_NAME.startsWith("dummy");

export async function uploadBuffer(buffer, folder = "hireflow", filename = "file") {
  if (isDummy) {
    // Local-friendly fallback URL so the rest of the flow keeps working.
    return {
      url: `https://placehold.co/600x800?text=${encodeURIComponent(filename)}`,
      publicId: `local/${Date.now()}-${filename}`,
    };
  }
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "auto", public_id: filename },
      (err, result) => {
        if (err) return reject(err);
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    stream.end(buffer);
  });
}
