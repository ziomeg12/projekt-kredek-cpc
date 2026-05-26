import { useState } from 'react';
import './Rooms.css';
import Pokoj from '../../components/Pokoj/Pokoj.jsx'

function Rooms() {
    const today = new Date()
    const [rooms, setRooms] = useState([])
    const [przyjazd, setPrzyjazd] = useState(today.toISOString().split('T')[0])
    const [wyjazd, setWyjazd] = useState(today.toISOString().split('T')[0])
    const [bezwieloos, setBezwieloos] = useState(false)
    const [lazienka, setLazienka] = useState(false)
    const [pokoje, setPokoje] = useState([])
    const [imie, setImie] = useState("")
    const [nazwisko, setNazwisko] = useState("")
    const [email, setEmail] = useState("")
    const [nrpokoju, setNrPokoju] = useState(0)
    const [znaleziono, setZnaleziono] = useState(false)
    const [searchinfo, setSearchinfo] = useState("")
    const [zarezerwowano, setZarezerwowano] = useState(false)
    const [komunikat, setKomunikat] = useState("")


    const handleSearch = async(e) => {
        e.preventDefault();
        setKomunikat("")
        const params = new URLSearchParams({
            przyjazd: przyjazd,
            wyjazd: wyjazd,
            wieloos: !bezwieloos,
            lazienka: lazienka
        })

        try {
            const response = await fetch('https://localhost:7074/Room/GetFilteredPokoje?' + params)
            if (!response.ok) {
                "wystąpił błąd"
            }
            const data = await response.json()
            console.log(data)
            if(data.length === 0) {
                setSearchinfo("Nieznaleziono wolnych pokoi dla wybranych kryteriów")
            }
            else {
                setSearchinfo("")
                setZnaleziono(true)
            }
            setPokoje(data)
        } catch (error) {
            console.error(error)
        }
        
    }

    const handleRezerwacja = async(e) => {
        e.preventDefault();
        setKomunikat("")
        const rezerwacja = {
            id: 0,
            pokoj: nrpokoju,
            data_rezerwacji: today,
            data_przyjazdu: przyjazd,
            date_wyjazdu: wyjazd,
            imie: imie,
            nazwisko: nazwisko,
            email: email
        }

        try {
            const response = await fetch('https://localhost:7074/Rezerwacja/CreateRezerwacja', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(rezerwacja)
            })

            if(!response.ok) {
                console.log("wystąpił błąd")
            }
            else {
                const res = await response.json()
                setZarezerwowano(res)
                if (res) {
                    setKomunikat("Rezerwacja przebiegła pomyślnie")
                }
                else {
                    setKomunikat("Wystąpił błąd")
                }
            }
        } catch(error) {
            console.log(error)
        }
    }

    return(
        <>
            <section className='rooms-main-section' id="rezerwacja">
                <h2 className='title-text'>Dostępne pokoje</h2>
                <h3 className='subtitle-text'>Tutaj możesz zobaczyć wszystkie możliwe opcje...</h3>
                <form onSubmit={handleSearch}>
                    <div className='form-container'>
                        <div className='form-property-container'>
                        <label htmlFor="przyjazd">Data przyjazdu</label>
                        <input type="date" name="przyjazd" value={przyjazd} onChange={e => setPrzyjazd(e.target.value)} required></input>
                        </div>
                        <div className='form-property-container'>
                        <label htmlFor="wyjazd">Data wyjazdu</label>
                        <input type="date" name="wyjazd" value={wyjazd} onChange={e => setWyjazd(e.target.value)} required></input>
                        </div>
                        <div className='form-property-container'>
                        <label htmlFor="wieloos">Bez wieloosobowych</label>
                        <input type="checkbox" name="wieloos" value={bezwieloos} onChange={e => setBezwieloos(!bezwieloos)}></input>
                        </div>
                        <div className='form-property-container'>
                        <label htmlFor="lazienka">Z łazienką</label>
                        <input type="checkbox" name="lazienka" value={lazienka} onChange={e => setLazienka(!lazienka)}></input>
                        </div>
                    </div>
                    <button type="submit" className='cool-button'>Szukaj</button>
                    
                </form>
                <form onSubmit={handleRezerwacja}>
                <div className='pokoje'>

                {znaleziono ? pokoje.map((pokoj) => (
                    <Pokoj key={pokoj.id} id={pokoj.id} cena={pokoj.cena} wieloos={pokoj.wieloosobowy} lazienka={pokoj.lazienka} max_miejsc={pokoj.max_miejsc} f={setNrPokoju}></Pokoj>
                    
                )) : <h3 className='subtitle-text'>{searchinfo}</h3>}
                </div>
                <h3 className='subtitle-text'>Tutaj wpisz dane do rezerwacji</h3>
                <div className='form-container'>
                    <div className='form-property-container'>
                    <label htmlFor='imie'>Imię</label>
                    <input type="text" name='imie' placeholder="imię" required value={imie} onChange={e => setImie(e.target.value)}></input>
                    </div>
                    <div className='form-property-container'>
                    <label htmlFor='nazwisko'>Nazwisko</label>
                    <input type='text' name='nazwisko' placeholder='nazwisko' required value={nazwisko} onChange={e => setNazwisko(e.target.value)}></input>
                    </div>
                    <div className='form-property-container'>
                    <label htmlFor='email'>Adres email</label>
                    <input type='email' name='email' placeholder='email' required value={email} onChange={e => setEmail(e.target.value)}></input>
                    </div>
                </div>
                </form>
                {zarezerwowano ? <h4 className='subtitle-text' color='green'>{komunikat}</h4> : <h4 className='subtitle-text' color='red'>{komunikat}</h4>}
                
            </section>
        </>
    )
}
export default Rooms