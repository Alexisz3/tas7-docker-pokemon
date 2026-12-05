import { useEffect, useState } from 'react'

const apiBaseUrl = import.meta.env.VITE_POKEAPI_BASE_URL

function cleanDescription(entries) {
  const spanish = entries.find((entry) => entry.language.name === 'es')
  const english = entries.find((entry) => entry.language.name === 'en')
  return (spanish ?? english)?.flavor_text.replace(/[\n\f]/g, ' ') ?? 'Descripción no disponible.'
}

function PokemonCard({ pokemon }) {
  return (
    <article className="pokemon-card">
      <span className="number">#{String(pokemon.id).padStart(3, '0')}</span>
      <img src={pokemon.image} alt={`Pokémon ${pokemon.name}`} />
      <h2>{pokemon.name}</h2>
      <p>{pokemon.description}</p>
    </article>
  )
}

export default function App() {
  const [pokemon, setPokemon] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadPokemon() {
      try {
        if (!apiBaseUrl) throw new Error('No se configuró VITE_POKEAPI_BASE_URL.')

        const response = await fetch(`${apiBaseUrl}/pokemon?limit=10`)
        if (!response.ok) throw new Error('No se pudo consultar la lista de Pokémon.')
        const { results } = await response.json()

        const cards = await Promise.all(
          results.map(async ({ url }) => {
            const detailResponse = await fetch(url)
            if (!detailResponse.ok) throw new Error('No se pudo consultar un Pokémon.')
            const detail = await detailResponse.json()

            const speciesResponse = await fetch(detail.species.url)
            if (!speciesResponse.ok) throw new Error('No se pudo consultar la descripción.')
            const species = await speciesResponse.json()

            return {
              id: detail.id,
              name: detail.name,
              image: detail.sprites.other['official-artwork'].front_default ?? detail.sprites.front_default,
              description: cleanDescription(species.flavor_text_entries),
            }
          }),
        )
        setPokemon(cards)
      } catch (loadError) {
        setError(loadError.message)
      }
    }

    loadPokemon()
  }, [])

  return (
    <main>
      <header>
        <p className="eyebrow">TAS7 · React + Docker</p>
        <h1>Pokémon Cards</h1>
        <p className="intro">Primeros diez Pokémon consultados desde la PokeAPI.</p>
      </header>

      {error && <p className="message error">{error}</p>}
      {!error && pokemon.length === 0 && <p className="message">Cargando las 10 tarjetas...</p>}
      <section className="cards" aria-live="polite">
        {pokemon.map((item) => <PokemonCard key={item.id} pokemon={item} />)}
      </section>
    </main>
  )
}
