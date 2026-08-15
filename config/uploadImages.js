const multer = require('multer')

const maxPhotoSize = 10 * 1024 * 1024 // 10MB, matches the Cloudinary free tier max image file size

const uploadImages = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: maxPhotoSize },
})

module.exports = uploadImages
