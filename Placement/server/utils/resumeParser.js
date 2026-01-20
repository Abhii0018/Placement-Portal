const fs = require('fs')
const path = require('path')
const pdfParse = require('pdf-parse')
const mammoth = require('mammoth')
let textract
try { textract = require('textract') } catch (e) { textract = null }

async function extractPdf(filePath) {
  const dataBuffer = fs.readFileSync(filePath)
  const data = await pdfParse(dataBuffer)
  return data.text || ''
}

async function extractDocx(filePath) {
  const result = await mammoth.extractRawText({ path: filePath })
  return result.value || ''
}

function extractWithTextract(filePath) {
  return new Promise((resolve, reject) => {
    if (!textract) return reject(new Error('textract not available'))
    textract.fromFileWithPath(filePath, (err, text) => {
      if (err) return reject(err)
      resolve(text || '')
    })
  })
}

async function extractText(filePath) {
  if (!filePath) throw new Error('No file path')
  const ext = path.extname(filePath).toLowerCase()
  if (ext === '.pdf') return extractPdf(filePath)
  if (ext === '.docx') return extractDocx(filePath)
  if (ext === '.doc') {
    // try textract for .doc
    if (textract) return extractWithTextract(filePath)
    throw new Error('.doc support requires textract')
  }
  // fallback: try textract if available
  if (textract) return extractWithTextract(filePath)
  throw new Error('Unsupported file type')
}

function extractSkills(text, skillList) {
  if (!text) return []
  const lower = text.toLowerCase()
  const found = new Set()
  for (const skill of skillList) {
    const key = skill.toLowerCase()
    // match whole words or common separators
    const re = new RegExp('\\b' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i')
    if (re.test(lower)) found.add(skill)
  }
  return Array.from(found)
}

module.exports = { extractText, extractSkills }
