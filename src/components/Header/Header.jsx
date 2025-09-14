import React, {useState} from 'react';
import "./Header.css";
import {BiMenuAltRight} from 'react-icons/bi';
import OutsideClickHandler from "react-outside-click-handler";

export default function Header() {

  const [menuOpen, setMenuOpen] = useState(false);

  const getMenuStyles = (menuOpen) => {
      if (document.documentElement.clientWidth <= 800) { // mouhema ale5er l condition hedhi
        return {right: !menuOpen && "-100%"}
      }
  } 

  return (
    <section className="h-wrapper">
      <div className="h-container flexCenter paddings innerWidth">
        <img src="./logo.png" alt="logo" width={100} />

        <OutsideClickHandler onOutsideClick={()=>setMenuOpen(false)}>
          <div className="h-menu flexCenter" style={getMenuStyles(menuOpen)}>
            <a href="">Risedencies</a>
            <a href="">Our Values</a>
            <a href="">Contact Us</a>
            <a href="">Get Started</a>
            <button className='button'>
              <a href="">Contact</a>
            </button>
          </div>
        </OutsideClickHandler>
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}><BiMenuAltRight size={30} /></div>
      </div>

    </section> 
  );
}
