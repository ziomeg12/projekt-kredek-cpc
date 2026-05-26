import { useState } from 'react'
import './Navbar.css'
import Menu from '../../assets/menu.svg'

function Navbar() {

  const [menu,setMenu] = useState(false)
  const links = ["Strona główna", "Rezerwacja", "O schronisku", "Kontakt"]
  const hrefs = ["#hero", "#rezerwacja", "#about", "#contact"]

  const handleMenu = () => {
    if(!menu) {
      setMenu(true)

    }
    else if(menu) {
      setMenu(false)
    }
    console.log(menu)
  }

  return (
    <>
      <nav>
        {links.map((link, index) => (
          <a className='anchor' key={index} href={hrefs[index]}><div className='link' key={link}>{link}</div></a>

        ))}
        <img src={Menu} onClick={handleMenu}></img>
        {menu && links.map((link, index) => (
          <a className='anchor-mobile' key={index} href={hrefs[index]}><div className='mobile-link' key={link}>{link}</div></a>
        ))}
      </nav>
    </>
  )
}

export default Navbar
