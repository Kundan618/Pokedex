

import { useState } from 'react';
import { FetchPokemonData } from '../../Services/FetchPokemonData';
import { useEffect } from 'react'
import { FetchPokemonByName } from '../../Services/FetchPokemonByName';
import PokemonList from './PokemonList';

const PokemonListContainer = ({ searchTerm }) => {
    const [pokemonList, setPokemonList] = useState([]);
    const [page, setPage] = useState(0);
    const [total, setTotal] = useState(0);

    const limit = 20;

    useEffect(() => {
        async function fetchData() {
            if (searchTerm === "") {
                const data = await FetchPokemonData(page * limit, limit);
                setPokemonList(data.pokemon);
                setTotal(data.total);
            } else {
                const data = await FetchPokemonByName(searchTerm)

                setPokemonList(data);
            }
        }
        fetchData();
    }, [page, searchTerm]);

    return (
        <>
            <PokemonList
                pokemonList={pokemonList}
                page={page}
                setPage={setPage}
                total={total}
                limit={limit}

            />
        </>
    )
}

export default PokemonListContainer
