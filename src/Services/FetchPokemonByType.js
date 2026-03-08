import axios from "axios";
import axiosInstance from "../Helpers/axiosInstance";

export async function FetchPokemonByType(type) {
    const res = await axiosInstance.get(`/type/${type}`);
    const list = res.data.pokemon.slice(1, 21);
    // console.log(res)
    // console.log(list)
    const pokemonPromise = list.map((p) => {
        // console.log(p.pokemon.url);
        return axios.get(p.pokemon.url);
    })
    const pokemonListData = await axios.all(pokemonPromise);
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
    // console.log(pokemonListData);
    // console.log(pokemonFinalList);
    return pokemonFinalList;
}