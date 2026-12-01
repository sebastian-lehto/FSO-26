const express = require('express')
const morgan = require('morgan')

const app = express();
const port = 3000;

morgan.token('body', (req) => JSON.stringify(req.body))

app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))
app.use(express.static('dist'))

const persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]

app.get('/api/persons', (req, res) => {
  res.json(persons)
})

app.get('/api/persons/:id', (req, res) => {
  const id = req.params.id
  const person = persons.find(p => p.id === id)

  if (!person) {
    return res.status(404).json({ error: 'Person not found' })
  }
  res.json(person)
})

app.get('/info', (req, res) => {
  const date = new Date()
  res.send(`<p>Phonebook has info for ${persons.length} people</p><p>${date}</p>`)
})

app.delete('/api/persons/:id', (req, res) => {
  const id = req.params.id
  const personIndex = persons.findIndex(p => p.id === id)

  if (personIndex === -1) {
    return res.status(404).json({ error: 'Person not found' })
  }

  persons.splice(personIndex, 1)
  res.status(204).end()
})

app.post('/api/persons', (req, res) => {
  const { name, number } = req.body
  const id = (Math.floor(Math.random() * 100000)).toString()

  if (!name || !number) {
      return res.status(400).json({ error: 'Name and number are required' })
  }

  if (persons.some(p => p.name === name)) {
    return res.status(400).json({ error: 'Name must be unique' })
  }

  const newPerson = { id, name, number }
  persons.push(newPerson)
  res.status(201).json(newPerson)
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
