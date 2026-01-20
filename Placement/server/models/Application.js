const mongoose = require('mongoose')

const ApplicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['applied','shortlisted','rejected'], default: 'applied' },
  appliedAt: { type: Date, default: Date.now }
  , resumeMatchPercentage: { type: Number },
  matchedSkills: { type: [String], default: [] }
  , decisionAt: { type: Date }
}, { timestamps: true })

module.exports = mongoose.model('Application', ApplicationSchema)
