const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const requireAdmin = require('../middleware/requireAdmin')
const Application = require('../models/Application')
const Job = require('../models/Job')
const User = require('../models/User')

// GET /admin/jobs/:jobId/applicants
router.get('/jobs/:jobId/applicants', auth, requireAdmin, async (req, res) => {
  try {
    const { jobId } = req.params
    const job = await Job.findById(jobId)
    if (!job) return res.status(404).json({ message: 'Job not found' })

    const apps = await Application.find({ jobId }).populate('studentId')
    const out = apps.map(a => ({
      id: a._id,
      student: {
        id: a.studentId?._id,
        name: a.studentId?.name,
        email: a.studentId?.email,
        branch: a.studentId?.branch,
        cgpa: a.studentId?.cgpa
      },
      resumeMatchPercentage: a.resumeMatchPercentage || 0,
      status: a.status,
      appliedAt: a.appliedAt,
      decisionAt: a.decisionAt || null
    }))

    // sort by resumeMatchPercentage desc
    out.sort((x,y)=> (y.resumeMatchPercentage || 0) - (x.resumeMatchPercentage || 0))
    return res.json({ applicants: out })
  } catch (err) {
    console.error('GET /admin/jobs/:jobId/applicants error', err)
    return res.status(500).json({ message: 'Server error' })
  }
})

// PATCH /admin/applications/:applicationId/status
router.patch('/applications/:applicationId/status', auth, requireAdmin, async (req, res) => {
  try {
    const { applicationId } = req.params
    const { status } = req.body
    if (!['shortlisted','rejected'].includes(status)) return res.status(400).json({ message: 'Invalid status' })

    const application = await Application.findById(applicationId)
    if (!application) return res.status(404).json({ message: 'Application not found' })

    application.status = status
    application.decisionAt = new Date()
    await application.save()
    return res.json({ success: true, application: { id: application._id, status: application.status, decisionAt: application.decisionAt } })
  } catch (err) {
    console.error('PATCH /admin/applications/:applicationId/status error', err)
    return res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
