import './Footer.css'
import Phone from '../../assets/phone.svg'
import Mail from '../../assets/mail.svg'
import Facebook from '../../assets/facebook.svg'

function Footer() {
    return(
        <>
            <footer id="contact">
                <div className='contact-div'>
                    <img src={Phone} alt='phone icon'></img>
                    <p>+48 123 456 789</p>
                </div>
                <div className='contact-div'>
                    <img src={Mail} alt='mail icon'></img>
                    <p>fikusnachatka@gmail.com</p>
                </div>
                <div className='contact-div'>
                    <img src={Facebook} alt='facebook icon'></img>
                    <p>fikusna.chatka</p>
                </div>
            </footer>
        </>
    )
}
export default Footer;