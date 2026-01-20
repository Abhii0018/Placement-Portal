const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()
app.use(express.json())
// allow requests from frontend origin (set FRONTEND_ORIGIN in .env), default Vite dev origin
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173'
app.use(cors({ origin: FRONTEND_ORIGIN }))

const PORT = process.env.PORT || 5000

// connect to mongo
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/placement'
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true }).then(()=>{
  console.log('Connected to MongoDB')
}).catch(err=>{
  console.error('MongoDB connection error', err)
})

// routes
app.use('/auth', require('./routes/auth'))
app.use('/jobs', require('./routes/jobs'))
app.use('/applications', require('./routes/applications'))
app.use('/student', require('./routes/student'))
app.use('/admin', require('./routes/admin'))

// serve uploaded files statically
const path = require('path')
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Seed sample jobs if none exist
const Job = require('./models/Job')
async function seedJobs(){
  try{
    const c = await Job.countDocuments()
    if (c === 0){
      console.log('Seeding sample jobs...')
      await Job.create([
        { companyName: 'Acme Corp', jobTitle: 'Frontend Developer', requiredSkills: ['React','CSS'], lastDate: new Date(Date.now() + 1000*60*60*24*30) },
        { companyName: 'Tech Solutions', jobTitle: 'Backend Engineer', requiredSkills: ['Node','MongoDB'], lastDate: new Date(Date.now() + 1000*60*60*24*20) },
        { companyName: 'DataLabs', jobTitle: 'ML Intern', requiredSkills: ['Python','ML'], lastDate: new Date(Date.now() + 1000*60*60*24*10) }
      ])
    }
  }catch(err){
    console.error('Job seeding error', err)
  }
}

// run seeding after connection
mongoose.connection.once('open', seedJobs)

app.get('/', (req, res) => res.send('Placement server running'))

app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`))
