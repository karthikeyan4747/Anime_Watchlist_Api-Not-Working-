require('dotenv').config()
const express = require('express')
const cors = require('cors')
const logger = require('./src/middleware/logger')
const errorHandler = require('./src/middleware/errorHandler')
const animeroute = require('./src/routes/anime-route')
const authroute = require('./src/routes/auth-route')

const app = express()

app.use(cors())
app.use(express.json())
app.use(logger)

app.use('/api/auth', authroute)
app.use('/api/anime', animeroute)

app.use(errorHandler)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`)
})