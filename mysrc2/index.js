const express = require('express')
const app = express()

require('dotenv').config()

const fs = require('node:fs/promises');

let PORT = process.env.PORT
let URL = process.env.URL
let FILEPATH = process.env.FILEPATH


async function readFile() {
  try {
    const data = await fs.readFile(`${FILEPATH}/test.txt`, { encoding: 'utf8' });
    console.log(data);
    return data;
  } catch (err) {
    return "Error reading file";
  }
}

async function writeFile(content) {
  try {
    await fs.appendFile(`${FILEPATH}/test.txt`, `\n${content}`);
  } catch (err) {
    console.log(err);
  }
}

app.get('/', (req, res) => {
  if(FILEPATH) {
    readFile()
    .then(fileContent => {
        res.send(`<p>Service with volume mounted at ${FILEPATH}: ${fileContent}</p> <img src=${URL}>`)
    })
    .catch(error => {
        console.error('Error reading file:', error)
        res.status(500).send('Error reading file')
    })
  } else {
    res.send(`<img src=${URL}>`)
  }
})

app.listen(PORT, () => {
  if(FILEPATH) {
    writeFile(`Server running on port ${PORT}`)
    .then(() => {
      console.log(`Server running on port ${PORT}`)
    })
  } else {
    console.log(`Server running on port ${PORT}`)
  }
})