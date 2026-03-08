
import { useNavigate } from 'react-router-dom';
import Pokemon from './Pokemon';
const PokemonContainer = ({ name, image, id, weight, height, types }) => {
    // console.log(types)
    const navigate = useNavigate();
    const handlePokemonRedirect = () => {
        // console.log(name, image, id)
        navigate(`/${name}/${id} `, { state: { name, image, weight, height, types } });
    }
    // console.log(id)
    return <Pokemon
        name={name}
        image={image}
        id={id}
        weight={weight}
        height={height}
        types={types}
        redirect={handlePokemonRedirect}
    />
}

export default PokemonContainer
