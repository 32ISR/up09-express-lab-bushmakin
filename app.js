const express = require("express")

const app = express()

app.use(express.json())

app.get('/api', (req,res) => {
    res.json({"messages": "i hate myself"}).status(200)
})

app.use((req,res) => {
    res.json({error: `Маршрут ${req.originalUrl} не найден`}).status(404)})


module.exports = app

