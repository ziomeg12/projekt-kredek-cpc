import { useState } from "react";
import './Hero.css';
import schronisko from '../../assets/trzykorony.jpg';
function Hero() {
    return (
        <>
            <section className="image-section" id="hero">
                <img src={schronisko}></img>
                <div className="title">
                    <h1>Fikuśna Chatka</h1>
                    <h2>Schronisko górskie</h2>
                    <a href="#rezerwacja"><button className="cool-button">Rezerwacja</button></a>
                </div>
            </section>

        </>
    )
}
export default Hero