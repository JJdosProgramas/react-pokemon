import { useEffect, useState } from 'react'

import './App.css'
import { getPokemonData, type PokemonResult } from './api/api'

function App() {
  const [pokemon, setPokemon] = useState<PokemonResult[]>([])

  useEffect(() => {
    getPokemonData().then((data) => {
      setPokemon(data)
    })
  }, [])

  return (
    <div className="teste">
      <h1>Pokemons</h1>
      {pokemon.map((pokemon) => (
        <div key={pokemon.id} className="card">
          <img style={{height:16, width:16}} src='/inf.png' />
          <h3 className='numero'>{`#000${pokemon.id}`}</h3>
          <div className='pkimg'>
          <img style={{height:160, width:160}} src={pokemon.url}  alt={pokemon.name}  /> 
          </div>  
          <h2>{pokemon.name}</h2>
        </div>
      ))}
    </div>
  )
}

export default App
