const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const auth = require('../middleware/auth')
require('dotenv').config()

// POST /auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: 'Please provide name, email and password' })

    const existing = await User.findOne({ email })
    if (existing) return res.status(400).json({ message: 'User already exists' })

    const user = new User({ name, email, password, role: 'student' })
    await user.save()
    return res.json({ message: 'Registration successful' })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Server error' })
  }
})

// POST /auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Please provide email and password' })

    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: 'Invalid credentials' })

    const isMatch = await user.comparePassword(password)
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' })

    const payload = { user: { id: user._id, name: user.name, email: user.email, role: user.role, googleId: user.googleId || null } }
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '12h' })

    return res.json({ token, user: payload.user })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Server error' })
  }
})

const { googleLogin } = require('../controllers/authController')

// POST /auth/google - verify Google credential (ID token) and login/create student
router.post('/google', googleLogin)

// GET /auth/me - returns logged in user
router.get('/me', auth, async (req, res) => {
  try {
    // req.user is set by middleware (from token). Return fresh user from DB to ensure latest fields.
    const user = await User.findById(req.user.id).select('-password')
    if (!user) return res.status(404).json({ message: 'User not found' })
    return res.json({ user })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
