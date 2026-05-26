import './Pokoj.css'
import Pokoj_obraz from '../../assets/lozko.jpg'
import Rooms from '../../containers/Rooms/Rooms.jsx'

function Pokoj(props) {
    
    return(
    <>
        <div className='pokoj'>
            <img src={Pokoj_obraz} alt="pokoj" width="300"></img>
            <h3>Pokój nr {props.id} ({props.max_miejsc} os.)</h3>
            <p>{props.cena} PLN za noc</p>
            {props.wieloos ? <p>Wieloosobowy</p> : <p>Prywatny</p>}
            {props.lazienka ? <p>Z łazienką</p> : <p>Bez łazienki</p>}
            <button type="submit" className='cool-button' onClick={() => props.f(props.id)}>Rezerwuj</button>
        </div>
    </>
    )
}
export default Pokoj