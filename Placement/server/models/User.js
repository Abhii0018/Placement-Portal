const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true
    },

    password: {
      type: String,
      required: function () {
        return this.authProvider === 'local'
      }
    },

    authProvider: {
      type: String,
      enum: ['local', 'google'],
      default: 'local'
    },

    googleId: {
      type: String,
      unique: true,
      sparse: true
    },

    role: {
      type: String,
      default: 'student'
    },

    // Resume & AI-related fields
    resumeUrl: {
      type: String
    },

    resumeUploadedAt: {
      type: Date
    },

    resumeText: {
      type: String
    },

    extractedSkills: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
)

// 🔐 Hash password only for local users
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  if (!this.password) return next()

  try {
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
    next()
  } catch (err) {
    next(err)
  }
})

// 🔍 Password comparison helper (safe for Google users)
UserSchema.methods.comparePassword = function (candidate) {
  if (!this.password) return Promise.resolve(false)
  return bcrypt.compare(candidate, this.password)
}

module.exports = mongoose.model('User', UserSchema)
