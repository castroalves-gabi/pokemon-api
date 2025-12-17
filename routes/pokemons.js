const express = require('express');
const router = express.Router();
const pokemons = require('../data/pokemons.json');


router.get('/', (req, res) => {
const offset = parseInt(req.query.offset) || 0;
const limit = parseInt(req.query.limit) || 20;


const results = pokemons.slice(offset, offset + limit);


res.json({
count: pokemons.length,
offset,
limit,
results
});
});


router.get('/:id', (req, res) => {
const id = parseInt(req.params.id);
const pokemon = pokemons.find(p => p.id === id);


if (!pokemon) {
return res.status(404).json({ error: 'Pokémon não encontrado' });
}


res.json(pokemon);
});


module.exports = router;