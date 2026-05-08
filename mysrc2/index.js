const express = require('express')
const app = express()

require('dotenv').config()

let PORT = process.env.PORT
let URL = process.env.URL

app.get('/', (req, res) => {
  res.send(`<img src=${URL}>`)
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})