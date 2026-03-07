
import './PokemonDetails.css'
import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const PokemonDetails = () => {
  const { state: { name, height, weight, image, types } } = useLocation()
  const navigate = useNavigate()
  return (
    <div className='pokemon-details-wrapper'>
      <h1
        style={{
          letterSpacing: '10px',
          marginBottom: "0px",
          cursor: 'pointer',

        }}
        onClick={() => {
          navigate('/')
        }}>

        POKEDEX
      </h1>
      <div className="name">{name}</div>
      <div className='pokemon-details-image'> <img src={image} alt={name} /></div>
      <div className='pokemon-attr'>
        <div>Height : {height}</div>
        <div>Weight : {weight}</div>
      </div>
      <div className='pokemon-types'>
        <b>Types :</b> {types.map((type) => {
          return <span key={type} className='type'>{type}</span>
        })}
      </div>
    </div>
  )
}

export default PokemonDetails
