require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const Person = require('./models/persons')

const app = express();
const port = process.env.PORT || 3001

morgan.token('body', (req) => JSON.stringify(req.body))

app.use(express.static('dist'))
app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

app.get('/api/persons', (req, res, next) => {
  Person.find({}).then(persons => {
    res.json(persons)
  })
  .catch(error => next(error))
})

app.get('/api/persons/:id', (req, res, next) => {
  const id = req.params.id
  Person.findById(id).then(person => {
    if (!person) {
      return res.status(404).json({ error: 'Person not found' })
    }
    res.json(person)
  })
  .catch(error => next(error))
})

app.get('/info', (req, res, next) => {
  const date = new Date()
  Person.countDocuments({}).then(count => {
    res.send(`<p>Phonebook has info for ${count} people</p><p>${date}</p>`)
  })
  .catch(error => next(error))
})

app.delete('/api/persons/:id', (req, res, next) => {
  const id = req.params.id
  Person.findByIdAndDelete(id).then(() => {
    res.status(204).end()
  })
  .catch(error => next(error))
})


app.post('/api/persons', (req, res, next) => {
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
  .catch(error => next(error))
})

app.put('/api/persons/:id', (req, res, next) => {
  const id = req.params.id
  const { name, number } = req.body

  Person.findById(id).then(person => {
    if (!person) {
      return res.status(404).json({ error: 'Person not found' })
    }

    person.name = name
    person.number = number

    return person.save().then(updatedPerson => {
      res.json(updatedPerson)
    })
  })
  .catch(error => next(error))
})

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  } 

  next(error)
}

app.use(errorHandler)

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
