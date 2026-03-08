import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Pokedex from '../Pokedex/Pokedex'
import PokemonDetailsContainer from '../PokemonDetails/PokemonDetailsContainer'

const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Pokedex />} />
      <Route path="/:name/:id" element={<PokemonDetailsContainer />} />
      <Route path="*" element={<div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "25px"
      }}>404 Not Found</div>} />
    </Routes>
  )
}

export default Routing
