const express = require('express')
const app = express()
app.use(express.text());

require('dotenv').config()

let PORT = process.env.PORT
let BACKEND = process.env.BACKEND

app.get('/', (req, res) => {
  fetch(BACKEND)
    .then(response => {
        response.text()
        .then(data => {
            console.log(data);
            res.send(`<h1>Hello World!</h1> ${data}`)
        })
    })
    .catch(error => {
        console.error('Error fetching backend data:', error)
        res.status(500).send('Error fetching backend data')
    }
  )
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})