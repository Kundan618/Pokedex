import React, { useState } from 'react'
import './Search.css' // import the css file
import { FetchPokemonByName } from '../../Services/FetchPokemonByName'
const Search = ({searchTerm, setSearchTerm}) => {
    
    return (
        <>
            <input
                type="text"
                id='search-pokemon'
                placeholder="Search Pokemon..."
                value={searchTerm}
                // value={name}
                // onChange={(e)=> setSearchTerm(e.target.value)}
                // onClick={()=> FetchPokemonByName("ditto")}
            />
        </>
    )
}

export default Search
