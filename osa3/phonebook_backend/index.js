const express = require('express')
const morgan = require('morgan')
require('dotenv').config()
const Person = require('./models/persons')

const app = express();
const port = process.env.PORT || 3001

morgan.token('body', (req) => JSON.stringify(req.body))

app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))
app.use(express.static('dist'))

app.get('/api/persons', (req, res) => {
  Person.find({}).then(persons => {
    res.json(persons)
  })
})

app.get('/api/persons/:id', (req, res) => {
  const id = req.params.id
  Person.findById(id).then(person => {
    if (!person) {
      return res.status(404).json({ error: 'Person not found' })
    }
    res.json(person)
  })
})

app.get('/info', (req, res) => {
  const date = new Date()
  Person.countDocuments({}).then(count => {
    res.send(`<p>Phonebook has info for ${count} people</p><p>${date}</p>`)
  })
})

app.delete('/api/persons/:id', (req, res) => {
  const id = req.params.id
  Person.findByIdAndDelete(id).then(() => {
    res.status(204).end()
  })
})

app.post('/api/persons', (req, res) => {
  const { name, number } = req.body

  if (!name || !number) {
      return res.status(400).json({ error: 'Name and number are required' })
  }

  Person.findOne({ name: name }).then(existingPerson => {
    if (existingPerson) {
      return res.status(400).json({ error: 'Name must be unique' })
    }

    const newPerson = new Person({
      name: name,
      number: number
    })

    newPerson.save().then(savedPerson => {
      res.status(201).json(savedPerson)
    })
  })
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
