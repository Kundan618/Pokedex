import axios from "axios";
import axiosInstance from "../Helpers/axiosInstance";


export async function FetchPokemonData(offset = 0, limit = 20) {
    try {
        const responce = await axiosInstance.get(`/pokemon?offset=${offset}&limit=${limit}`);
        // console.log(responce.data);

        const pokemonResults = responce.data.results;
        // console.log(pokemonResults);

        const pokemonPromise = pokemonResults.map((pokemon) => {
            // const url = pokemon.url;
            // console.log(url);
            return axios.get(pokemon.url)
        })
        // console.log(pokemonPromise);

        const pokemonListData = await axios.all(pokemonPromise);
        // console.log(pokemonListData);

        // console.log(pokemonListData.map((pokemon) => pokemon.data));
        const pokemonFinalList = pokemonListData.map((pokemonData) => {
            const pokemon = pokemonData.data;
            return {
                id: pokemon.id,
                name: pokemon.name,
                height: pokemon.height,
                weight: pokemon.weight,
                image: pokemon.sprites.other.dream_world.front_default,
                types: pokemon.types.map((typeInfo) => typeInfo.type.name),
            }
        });
        // console.log(pokemonFinalList);
        return {
            pokemon: pokemonFinalList,
            total: responce.data.count, // total count of pokemon
        }


    } catch (error) {
        return error;
    }

}