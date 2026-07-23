const ImageKit = require('@imagekit/nodejs')

/**
 * ImageKit SDK instance — configured via environment variables.
 *
 * Required .env variables:
 *   IMAGEKIT_PUBLIC_KEY      — Your ImageKit public API key
 *   IMAGEKIT_PRIVATE_KEY     — Your ImageKit private API key
 *   IMAGEKIT_URL_ENDPOINT    — Your ImageKit URL endpoint (e.g. https://ik.imagekit.io/your_id)
 */
const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
})

/**
 * Upload a file buffer to ImageKit
 * @param {Buffer}  fileBuffer  - File buffer from multer (memoryStorage)
 * @param {string}  fileName    - File name to store in ImageKit
 * @param {string}  [folder]    - Destination folder (default: "/taskapp")
 * @returns {Promise<object>}   - ImageKit upload response { url, fileId, name, ... }
 */
const uploadToImageKit = async (fileBuffer, fileName, folder = '/taskapp') => {
  const base64 = fileBuffer.toString('base64')
  const response = await imagekit.upload({
    file: base64,
    fileName,
    folder,
    useUniqueFileName: true,
  })
  return response
}

/**
 * Delete a file from ImageKit by its fileId
 * @param {string} fileId - ImageKit file ID (returned from uploadToImageKit)
 * @returns {Promise<object>} - ImageKit deletion response
 */
const deleteFromImageKit = async (fileId) => {
  const response = await imagekit.deleteFile(fileId)
  return response
}

/**
 * Generate a signed URL for private/restricted files
 * @param {string} filePath    - ImageKit file path (relative to urlEndpoint)
 * @param {number} [expireTime] - Expiry in seconds from now (default: 300)
 * @returns {string}           - Signed URL string
 */
const getSignedUrl = (filePath, expireTime = 300) => {
  const expiry = Math.floor(Date.now() / 1000) + expireTime
  return imagekit.url({
    path: filePath,
    signed: true,
    expire: expiry,
  })
}

module.exports = { imagekit, uploadToImageKit, deleteFromImageKit, getSignedUrl }
