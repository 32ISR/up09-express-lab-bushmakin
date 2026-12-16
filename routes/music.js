const express = require('express')

const router = express.Router()

let music = [
  { id: 1, title: 'Doomsday', artist: 'MF DOOM', duration: 245, liked: true },
  { id: 2, title: 'Rhymes Like Dimes', artist: 'MF DOOM', duration: 258, liked: false },
  { id: 3, title: 'Beef Rapp', artist: 'MF DOOM', duration: 211, liked: true }
]


router.get('/', (req, res) => {
  res.json(music)
})


router.post('/', (req, res) => {
  const { title, artist, duration, liked } = req.body

  const newTrack = {
    id: Date.now(),
    title: title.trim(),
    artist: artist.trim(),
    duration: Number(duration),
    liked: liked ?? false
  }

  music.push(newTrack)

  res.status(201).json(newTrack)
})


router.get('/:id', (req, res) => {
  const id = Number(req.params.id)
  const track = music.find((t) => t.id === id)

  if (!track) {
    return res.status(404).json({ message: `Трек с id=${id} не найден` })
  }

  res.json(track)
})


router.patch('/:id', (req, res) => {
  const id = Number(req.params.id)
  const trackIndex = music.findIndex((t) => t.id === id)

  if (trackIndex === -1) {
    return res.status(404).json({ message: `Трек с id=${id} не найден` })
  }

  const { id: _ignoredId, ...updates } = req.body

  music[trackIndex] = { ...music[trackIndex], ...updates }

  res.json(music[trackIndex])
})


router.delete('/:id', (req, res) => {
  const id = Number(req.params.id)
  const track = music.find((t) => t.id === id)

  if (!track) {
    return res.status(404).json({ message: `Трек с id=${id} не найден` })
  }

  music = music.filter((t) => t.id !== id)

  res.status(204).end()
})

module.exports = router