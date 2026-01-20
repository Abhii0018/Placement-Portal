const multer = require('multer')
const path = require('path')
const fs = require('fs')

const UPLOAD_DIR = path.join(__dirname, '..', 'uploads', 'resumes')
fs.mkdirSync(UPLOAD_DIR, { recursive: true })

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOAD_DIR)
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname)
    const name = file.originalname.replace(ext, '').replace(/[^a-z0-9-_]/gi, '_')
    cb(null, `${Date.now()}_${name}${ext}`)
  }
})

function fileFilter (req, file, cb) {
  const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  if (allowed.includes(file.mimetype)) cb(null, true)
  else cb(new Error('Invalid file type'))
}

const upload = multer({ storage, limits: { fileSize: 2 * 1024 * 1024 }, fileFilter })

module.exports = upload
