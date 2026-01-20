const mongoose = require('mongoose')

const JobSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  jobTitle: { type: String, required: true },
  requiredSkills: { type: [String], default: [] },
  lastDate: { type: Date, required: true }
}, { timestamps: true })

module.exports = mongoose.model('Job', JobSchema)
