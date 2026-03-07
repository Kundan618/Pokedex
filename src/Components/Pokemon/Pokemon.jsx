
import { useNavigate } from 'react-router-dom';
import './Pokemon.css'
const Pokemon = ({name, image, id, weight, height, types}) => {
    console.log(types)
    const navigate = useNavigate();
    const handlePokemonRedirect = () => {
        // console.log(name, image, id)
        navigate(`/${name}/${id} `, {state:{name, image, weight, height, types}});
    }
    // console.log(id)
    return (
        <div className='pokemon-card' key={id} onClick={handlePokemonRedirect}>
            <div className='pokemon-image'>
                <img src={image} alt={name} />
            </div>
            <div className='pokemon-name'>{name}</div>
        </div>
    )
}

export default Pokemon
