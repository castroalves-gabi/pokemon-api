fetch('/api/pokemons')
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById('pokemons');

    data.results.forEach(pokemon => {
      const div = document.createElement('div');

      div.innerHTML = `
        <strong>${pokemon.name}</strong><br>
        Tipos: ${pokemon.types.join(', ')}<br>
        HP: ${pokemon.stats.hp}<br><br>
      `;

      container.appendChild(div);
    });
  })
  .catch(error => {
    console.error('Erro ao carregar pokémons:', error);
  });
