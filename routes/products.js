const express = require('express')

const router = express.Router()

let products = [
  { id: 1, title: 'Ноутбук', price: 75000, inStock: true, category: 'Электроника' },
  { id: 2, title: 'Мышь', price: 1500, inStock: false, category: 'Аксессуары' },
  { id: 3, title: 'Клавиатура', price: 3000, inStock: true, category: 'Аксессуары' }
]

router.get('/', (req, res) => {
  res.json(products)
})

router.post('/', (req, res) => {
  const { title, price, inStock, category } = req.body

  const newProduct = {
    id: Date.now(),
    title: title.trim(),
    price: Number(price),
    inStock: inStock ?? false,
    category: category ?? 'Без категории'
  }

  products.push(newProduct)

  res.status(201).json(newProduct)
})

router.get('/:id', (req, res) => {
  const id = Number(req.params.id)
  const product = products.find((p) => p.id === id)

  if (!product) {
    return res.status(404).json({ message: `Товар с id=${id} не найден` })
  }

  res.json(product)
})

router.patch('/:id', (req, res) => {
  const id = Number(req.params.id)
  const productIndex = products.findIndex((p) => p.id === id)

  if (productIndex === -1) {
    return res.status(404).json({ message: `Товар с id=${id} не найден` })
  }

  const { id: _ignoredId, ...updates } = req.body

  products[productIndex] = { ...products[productIndex], ...updates }

  res.json(products[productIndex])
})

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id)
  const product = products.find((p) => p.id === id)

  if (!product) {
    return res.status(404).json({ message: `Товар с id=${id} не найден` })
  }

  products = products.filter((p) => p.id !== id)

  res.status(204).end()
})

module.exports = router