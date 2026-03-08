
import './PokemonList.css' // import the css file
import Pagination from '../Pagination/Pagination';
import PokemonContainer from '../Pokemon/PokemonContainer';

const PokemonList = ({ pokemonList, page, setPage, total, limit}) => {

    return (
        <>
            <div className='pokemon-list-header'>
                Pokemon list
            </div>
            <div className='pokemon-list-wrapper'>
                {pokemonList.map((pokemon) => {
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
            <Pagination
                page={page}
                setPage={setPage}
                total={total}
                limit={limit}

            />
        </>
    )
}

export default PokemonList
