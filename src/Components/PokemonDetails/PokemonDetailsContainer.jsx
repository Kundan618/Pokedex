
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FetchPokemonByType } from '../../Services/FetchPokemonByType'
import PokemonDetails from './PokemonDetails'

const PokemonDetailsContainer = () => {
  const { state: { name, height, weight, image, types } } = useLocation()
  const [similarPokemon, setSimilarPokemon] = useState(null);
  const navigate = useNavigate()
  useEffect(() => {
    async function fetchSimilar() {
      const type = types[0];
      const data = await FetchPokemonByType(type);
      //  console.log(data);
      setSimilarPokemon(data);

    }
    fetchSimilar();
  }, [])
  return (
    <>
      <PokemonDetails
      name={name}
      height={height}
      weight={weight}
      image={image}
      types={types}
      navigate={navigate}
      similarPokemon={similarPokemon}
      />


    </>
  )
}

export default PokemonDetailsContainer
