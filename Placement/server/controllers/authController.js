const jwt = require('jsonwebtoken')
const User = require('../models/User')
const { verifyGoogleToken } = require('../utils/googleVerify')

// Helper to create JWT
function createJwt(user) {
  const payload = { user: { id: user._id, name: user.name, email: user.email, role: user.role, googleId: user.googleId || null } }
  return jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '12h' })
}

// POST /auth/google
async function googleLogin(req, res) {
  try {
    const { credential } = req.body
    if (!credential) return res.status(400).json({ message: 'Missing credential' })

    // Verify token with Google
    let info
    try {
      info = await verifyGoogleToken(credential)
    } catch (err) {
      console.error('Invalid Google token', err)
      return res.status(401).json({ message: 'Invalid Google ID token' })
    }

    const { email, name, googleId } = info
    if (!email) return res.status(400).json({ message: 'Google token did not contain email' })

    // Find or create user
    let user = await User.findOne({ email })
    if (user) {
      // Do not allow admin login via Google
      if (user.role && user.role !== 'student') return res.status(403).json({ message: 'Unauthorized provider for this account' })
      // persist googleId if not set (do not overwrite authProvider for existing local users)
      if (!user.googleId && googleId) user.googleId = googleId
      await user.save()
    } else {
      // Create new student user with authProvider='google' (no password)
      user = new User({ name: name || email.split('@')[0], email, role: 'student', authProvider: 'google', googleId })
      await user.save()
    }

    const token = createJwt(user)
    return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role, googleId: user.googleId || null } })
  } catch (err) {
    console.error('Google login error', err)
    return res.status(500).json({ message: 'Server error' })
  }
}

module.exports = { googleLogin }
