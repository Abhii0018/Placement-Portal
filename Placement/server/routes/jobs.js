const express = require('express')
const router = express.Router()
const Job = require('../models/Job')

// GET /jobs - public list of jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 })
    // map to simple shape expected by frontend
    const out = jobs.map(j => ({ id: j._id, companyName: j.companyName, jobTitle: j.jobTitle, requiredSkills: j.requiredSkills, lastDate: j.lastDate }))
    return res.json({ jobs: out })
  } catch (err) {
    console.error('GET /jobs error', err)
    return res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
