

import { useState } from 'react';
import { FetchPokemonData } from '../../Services/FetchPokemonData';
import './PokemonList.css' // import the css file
import { useEffect } from 'react'
import Pokemon from '../Pokemon/Pokemon';
import Pagination from '../Pagination/Pagination';
import { FetchPokemonByName } from '../../Services/FetchPokemonByName';

const PokemonList = ({searchTerm}) => {
    const [pokemonList, setPokemonList] = useState([]);
    const [page, setPage] = useState(0);
    const [total, setTotal] = useState(0);

    const limit = 20;

    useEffect(() => {
        async function fetchData() {
            if(searchTerm === ""){
                const data = await FetchPokemonData(page * limit, limit);
                setPokemonList(data.pokemon);
                setTotal(data.total);
            } else{
                const data = await FetchPokemonByName(searchTerm)

                setPokemonList(data);
            }
        }
        fetchData();
    }, [page, searchTerm]);

    return (
        <>
            <div className='pokemon-list-header'>
                Pokemon list
            </div>
            <div className='pokemon-list-wrapper'>
                {pokemonList.map((pokemon) => {
                    return (
                        <Pokemon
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
