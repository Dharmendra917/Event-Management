import imagekit from "../config/imagekit.js";

/**
 * Upload a file buffer to ImageKit.
 * @param {Buffer} buffer - File buffer from Multer memoryStorage.
 * @param {string} fileName - Name for the uploaded file.
 * @param {string} folder - ImageKit folder path, e.g. "/events/banners".
 * @returns {Promise<{url: string, fileId: string}>}
 */
export async function uploadToImageKit(buffer, fileName, folder = "/uploads") {
  // ImageKit accepts base64 string or a buffer for the `file` parameter.
  const result = await imagekit.upload({
    file: buffer.toString("base64"),
    fileName,
    folder,
    useUniqueFileName: true, // Avoid collisions when the same name is uploaded twice.
  });

  return {
    url: result.url,
    fileId: result.fileId,
  };
}

/**
 * Delete a file from ImageKit by fileId (used when replacing or deleting an event).
 */
export async function deleteFromImageKit(fileId) {
  if (!fileId) return;
  try {
    await imagekit.deleteFile(fileId);
  } catch (err) {
    // Log but do not fail the main request if cleanup fails.
    console.error("ImageKit delete failed:", err.message);
  }
}