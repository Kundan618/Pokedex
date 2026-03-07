import React, { useState } from 'react'
import './Pokedex.css' // import the css file
import Search from '../Search/Search'
import PokemonList from '../PokemonList/PokemonList'
const Pokedex = () => {

  const[searchTerm, setSearchTerm] = useState("");
  return (
    <div className='pokedex-wrapper' >
      <h1>POKEDEX</h1>
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      <PokemonList searchTerm={searchTerm}/>
    </div>
  )
}

export default Pokedex
