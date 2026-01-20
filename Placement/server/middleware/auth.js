const jwt = require('jsonwebtoken')
require('dotenv').config()

module.exports = function (req, res, next) {
  const authHeader = req.header('Authorization')
  if (!authHeader) return res.status(401).json({ message: 'No token, authorization denied' })

  const token = authHeader.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'Invalid token format' })

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret')
    req.user = decoded.user
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Token is not valid' })
  }
}
