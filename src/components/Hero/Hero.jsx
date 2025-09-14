import React from 'react';
import "./Hero.css";
import {HiLocationMarker} from 'react-icons/hi';
import CountUp from "react-countup";
import {motion} from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-wrapper">
        <div className="hero-container paddings innerWidth flexCenter">
            {/* left part */}
            <div className="hero-left flexColStart">
                <div className="hero-title">
                    <motion.h1
                        initial = {{y: "2rem", opacity: 0}}
                        animate = {{y: "0", opacity: 1}}
                        transition = {{
                            duration: 2,
                            type: "spring"
                        }}
                    >Discover <br /> Most Affordable <br /> Property</motion.h1>
                </div>
                <div className="hero-des flexColStart">
                    <span className='secondaryText'>Find a variety of properties that suits you very easilly</span>
                    <span className='secondaryText'>Forget all difficulties in finding a residence for you</span>
                </div>
                <div className="search-bar flexCenter">
                    <HiLocationMarker color="var(--blue)" />
                    <input type="text" />
                    <button className="button">Search</button>
                </div>
                <div className="stats flexCenter">
                    <div className="flexColCenter stat">
                        <span>
                            <CountUp start={8800} end={9000} duration={4} />
                            <span>+</span>
                        </span>
                        <span className='secondaryText'>Premium Buildings</span>
                    </div>
                    <div className="flexColCenter stat">
                        <span>
                            <CountUp start={1950} end={2000} duration={4} />
                            <span>+</span>
                        </span>
                        <span className='secondaryText'>Happy Clients</span>
                    </div>
                    <div className="flexColCenter stat">
                        <span>
                            <CountUp end={28} />
                            <span>+</span>
                        </span>
                        <span className='secondaryText'>Award Winner</span>
                    </div>
                </div>
            </div>
            {/* right part */}
            <div className="hero-right flexCenter">
                <motion.div 
                initial = {{x: "7rem", opacity: 0}} 
                animate = {{x: 0, opacity: 1}} 
                transition = {
                    {
                        duration: 2,
                        type: "spring"
                    }
                }
                className="image-container">
                    <img src="./hero-image.png" alt="ma famech" />
                </motion.div>
            </div>
        </div>
    </section>
  );
}
 
