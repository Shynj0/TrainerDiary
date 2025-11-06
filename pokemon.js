const API_BASE = "https://pokeapi.co/api/v2";

async function getGen1Pokemon() {
  try {
    const res = await fetch(`${API_BASE}/generation/1`);
    const data = await res.json();
    const names = data.pokemon_species.map(p => p.name);

    const pokemonDetails = [];
    for (const name of names) {
      const detailRes = await fetch(`${API_BASE}/pokemon/${name}`);
      const detail = await detailRes.json();
      pokemonDetails.push({
        id: detail.id,
        name: detail.name,
        types: detail.types.map(t => t.type.name),
        height: detail.height,
        weight: detail.weight,
        sprite: detail.sprites.front_default
      });
    }

    pokemonDetails.sort((a, b) => a.id - b.id);
    return pokemonDetails;
  } catch (err) {
    console.error("Error fetching Pokémon:", err);
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>\"']/g, c => (
    {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]
  ));
}

async function renderPokemons(event) {
  event.preventDefault();

  const gridEl = document.getElementById('grid');
  gridEl.innerHTML = "Carregando Pokémons...";

  const pokemons = await getGen1Pokemon();

  gridEl.innerHTML = "";

  for (const pokemon of pokemons) {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <div class="sprite">
        ${pokemon.sprite
          ? `<img src="${pokemon.sprite}" alt="${pokemon.name}" width="96" height="96" decoding="async">`
          : '—'}
      </div>
      <div class="name">${escapeHtml(pokemon.name)}</div>
      <div class="id">#${String(pokemon.id).padStart(3, '0')}</div>
      <div class="types">
        ${pokemon.types.map(t => `<div class="type">${escapeHtml(t)}</div>`).join('')}
      </div>
    `;
    gridEl.appendChild(div);
  }
}

document.getElementById("render").addEventListener("click", renderPokemons);