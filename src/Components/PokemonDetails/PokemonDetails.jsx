
import './PokemonDetails.css'
import PokemonContainer from '../Pokemon/PokemonContainer'

const PokemonDetails = ({ name, height, weight, image, types, navigate, similarPokemon }) => {

  return (
    <>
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
      <div className='similar-pokemon-container'
      style={{
        display:"flex",
        flexDirection:"column",
        alignItems:"center",

      }}
      >
        <div className='similar-list-header'
        style={{
          fontSize:"30px",
          margin:" 1.5rem 0",
        }}
        >
          Similar Pokemon
        </div>
        <div className='pokemon-list-wrapper'>
          {similarPokemon?.map((pokemon) => {
            return (
              <PokemonContainer
                name={pokemon.name}
                id={pokemon.id}
                weight={pokemon.weight}
                height={pokemon.height}
                image={pokemon.image}
                types={pokemon.types}

              />
            )
          })}
        </div>
      </div>


    </>
  )
}

export default PokemonDetails
