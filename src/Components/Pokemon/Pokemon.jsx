
import './Pokemon.css'
const Pokemon = ({name, image, id, redirect}) => {
   
    return (
        <div className='pokemon-card' key={id} onClick={redirect}>
            <div className='pokemon-image'>
                <img src={image} alt={name} />
            </div>
            <div className='pokemon-name'>{name}</div>
        </div>
    )
}

export default Pokemon
