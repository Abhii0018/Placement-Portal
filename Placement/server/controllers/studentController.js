const path = require('path')
const User = require('../models/User')
const { extractText, extractSkills } = require('../utils/resumeParser')

// simple skill list (can be extended)
const SKILL_LIST = ['JavaScript','TypeScript','React','Node','Express','MongoDB','SQL','Python','Java','C++','AWS','Docker','Kubernetes','HTML','CSS']

// POST /student/resume
async function uploadResume(req, res) {
  try {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' })
    if (req.user.role !== 'student') return res.status(403).json({ message: 'Only students can upload resumes' })

    if (!req.file) return res.status(400).json({ message: 'No file uploaded' })

    const relPath = path.join('uploads', 'resumes', req.file.filename)
    const updated = await User.findByIdAndUpdate(req.user.id, { resumeUrl: `/${relPath.replace(/\\/g, '/')}`, resumeUploadedAt: new Date() }, { new: true }).select('-password')
    return res.json({ user: updated })
  } catch (err) {
    console.error('uploadResume error', err)
    if (err.message === 'Invalid file type') return res.status(400).json({ message: 'Invalid file type' })
    if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ message: 'File too large' })
    return res.status(500).json({ message: 'Server error' })
  }
}

module.exports = { uploadResume }

// POST /student/resume/analyze
async function analyzeResume(req, res) {
  try {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' })
    if (req.user.role !== 'student') return res.status(403).json({ message: 'Only students' })

    const user = await User.findById(req.user.id)
    if (!user) return res.status(404).json({ message: 'User not found' })
    if (!user.resumeUrl) return res.status(400).json({ message: 'No resume uploaded' })

    const filePath = path.join(__dirname, '..', user.resumeUrl.replace(/^\//, ''))
    let text
    try {
      text = await extractText(filePath)
    } catch (err) {
      console.error('Extraction error', err)
      return res.status(500).json({ message: 'Failed to extract resume text', detail: err.message })
    }

    const skills = extractSkills(text, SKILL_LIST)
    user.resumeText = text
    user.extractedSkills = skills
    await user.save()

    return res.json({ extractedSkills: skills })
  } catch (err) {
    console.error('analyzeResume error', err)
    return res.status(500).json({ message: 'Server error' })
  }
}

module.exports = { uploadResume, analyzeResume }
