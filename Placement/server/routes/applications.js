const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const Application = require('../models/Application')
const Job = require('../models/Job')
const User = require('../models/User')

// POST /applications/apply - apply to a job (student only)
router.post('/apply', auth, async (req, res) => {
  try {
    const user = req.user
    if (!user || user.role !== 'student') return res.status(403).json({ message: 'Only students can apply' })

    const { jobId } = req.body
    if (!jobId) return res.status(400).json({ message: 'Missing jobId' })

    // validate job exists
    const job = await Job.findById(jobId)
    if (!job) return res.status(400).json({ message: 'Invalid jobId' })

    // check duplicate
    const existing = await Application.findOne({ jobId, studentId: user.id })
    if (existing) return res.status(400).json({ message: 'Already applied to this job' })

    const app = new Application({ jobId, studentId: user.id, status: 'applied' })
    await app.save()
    return res.json({ success: true, application: { id: app._id, jobId: app.jobId, studentId: app.studentId, status: app.status, appliedAt: app.appliedAt } })
  } catch (err) {
    console.error('POST /applications/apply error', err)
    return res.status(500).json({ message: 'Server error' })
  }
})

// GET /applications/my - list applications for current student
router.get('/my', auth, async (req, res) => {
  try {
    const user = req.user
    if (!user || user.role !== 'student') return res.status(403).json({ message: 'Only students' })
    const apps = await Application.find({ studentId: user.id }).populate('jobId')
    const out = apps.map(a => ({ id: a._id, jobId: a.jobId?._id, status: a.status, appliedAt: a.appliedAt }))
    return res.json({ applications: out })
  } catch (err) {
    console.error('GET /applications/my error', err)
    return res.status(500).json({ message: 'Server error' })
  }
})

// POST /applications/match - calculate resume-job match percentage
router.post('/match', auth, async (req, res) => {
  try {
    const user = req.user
    if (!user || user.role !== 'student') return res.status(403).json({ message: 'Only students' })

    const { jobId } = req.body
    if (!jobId) return res.status(400).json({ message: 'Missing jobId' })

    const job = await Job.findById(jobId)
    if (!job) return res.status(404).json({ message: 'Job not found' })

    const application = await Application.findOne({ jobId, studentId: user.id })
    if (!application) return res.status(404).json({ message: 'Application not found' })

    const student = await User.findById(user.id)
    if (!student) return res.status(404).json({ message: 'Student not found' })

    const resumeSkills = Array.isArray(student.extractedSkills) ? student.extractedSkills.map(s=>String(s).toLowerCase()) : []
    if (!resumeSkills.length) return res.status(400).json({ message: 'Resume not analyzed or no skills extracted' })

    const jobSkills = Array.isArray(job.requiredSkills) ? job.requiredSkills.map(s=>String(s).toLowerCase()) : []
    const totalJobSkills = jobSkills.length
    if (totalJobSkills === 0) {
      application.resumeMatchPercentage = 0
      application.matchedSkills = []
      await application.save()
      return res.json({ matchPercentage: 0, matchedSkills: [] })
    }

    const matchedSet = new Set()
    for (const js of jobSkills) {
      if (resumeSkills.includes(js)) matchedSet.add(js)
    }
    const matchedSkills = Array.from(matchedSet)
    const matchPercentage = Math.round((matchedSkills.length / totalJobSkills) * 100)

    application.resumeMatchPercentage = matchPercentage
    application.matchedSkills = matchedSkills
    await application.save()

    return res.json({ matchPercentage, matchedSkills })
  } catch (err) {
    console.error('POST /applications/match error', err)
    return res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router

