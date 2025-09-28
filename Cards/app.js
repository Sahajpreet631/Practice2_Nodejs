// app.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // parse JSON bodies

// In-memory storage
let cards = [];
let nextId = 1;

// Simple validation helpers
const SUITS = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
const VALUES = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];

function isValidSuit(suit) {
  return SUITS.includes(suit);
}
function isValidValue(value) {
  return VALUES.includes(String(value));
}

/*
  Endpoints:
  GET    /cards        -> list all cards
  POST   /cards        -> add new card { suit, value }
  GET    /cards/:id    -> fetch card by id
  DELETE /cards/:id    -> delete card by id
*/

// List all cards
app.get('/cards', (req, res) => {
  res.json(cards);
});

// Add a new card
app.post('/cards', (req, res) => {
  const { suit, value } = req.body;
  if (!suit || !value) {
    return res.status(400).json({ error: 'Missing suit or value in request body' });
  }
  if (!isValidSuit(suit) || !isValidValue(value)) {
    return res.status(400).json({ error: `Invalid suit or value. Allowed suits: ${SUITS.join(', ')}. Allowed values: ${VALUES.join(', ')}` });
  }

  const card = { id: nextId++, suit, value };
  cards.push(card);
  res.status(201).json(card);
});

// Get a card by id
app.get('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const card = cards.find(c => c.id === id);
  if (!card) return res.status(404).json({ error: 'Card not found' });
  res.json(card);
});

// Delete a card by id
app.delete('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = cards.findIndex(c => c.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Card not found' });
  const removed = cards.splice(idx, 1)[0];
  res.json({ deleted: removed });
});

// Root health-check
app.get('/', (req, res) => res.json({ status: 'Playing Cards API running' }));

app.listen(PORT, () => {
  console.log(`Playing Cards API listening at http://localhost:${PORT}`);
});
