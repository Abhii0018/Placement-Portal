const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const upload = require('../middleware/uploadResume')
const { uploadResume, analyzeResume } = require('../controllers/studentController')

// POST /student/resume
router.post('/resume', auth, upload.single('resume'), uploadResume)

// POST /student/resume/analyze
router.post('/resume/analyze', auth, analyzeResume)

module.exports = router
