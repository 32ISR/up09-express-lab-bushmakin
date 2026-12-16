const express = require('express')
const productsRouter = require('./routes/products')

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
  res.json({ message: 'Добро пожаловать в API товаров' })
})

app.use('/api/products', productsRouter)

app.use((req, res) => {
  res.status(404).json({ error: `Маршрут ${req.originalUrl} не найден` })
})

module.exports = app