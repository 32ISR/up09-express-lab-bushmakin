const express = require('express')
const musicRouter = require('./routes/music')

const app = express()

app.use(express.json())

app.use((req, res, next) => {
  const startedAt = new Date()

  res.on('finish', () => {
    console.log(`${startedAt.toISOString()} ${req.method} ${req.originalUrl}`)
  })

  next()
}) 

app.get('/', (req, res) => {
  res.json({ message: 'Добро пожаловать в API music' })
})

app.use('/api/music', musicRouter)

app.use((req, res) => {
  res.status(404).json({ error: `Маршрут ${req.originalUrl} не найден` })
})

module.exports = app