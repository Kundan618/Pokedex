import axiosInstance from "../Helpers/axiosInstance"



export async function FetchPokemonByName(name){
    try{
        const res = await axiosInstance.get(`/${name}`);
        // console.log(res)
        return [{
            id: res.data.id,
            name:res.data.name,
            image:res.data.sprites.other?.dream_world.front_default,
            type: res.data.types.map((typeInfo)=> typeInfo.type.name),
        }]
    } catch(error){
        return error
    }
}