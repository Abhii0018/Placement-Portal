const { OAuth2Client } = require('google-auth-library')
require('dotenv').config()

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

async function verifyGoogleToken(idToken) {
  if (!idToken) throw new Error('Missing id token')
  const ticket = await client.verifyIdToken({ idToken, audience: process.env.GOOGLE_CLIENT_ID })
  const payload = ticket.getPayload()
  // payload contains: email, name, sub (google user id), picture, etc.
  return {
    email: payload.email,
    name: payload.name,
    googleId: payload.sub,
    payload
  }
}

module.exports = { verifyGoogleToken }
