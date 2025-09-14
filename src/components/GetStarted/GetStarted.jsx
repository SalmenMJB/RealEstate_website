import React from 'react';
import "./GetStarted.css";

const GetStarted = () => {
  return (
    <section className='g-wrapper'>
        <div className="paddings innerWidth g-container">
            <div className="flexColCenter inner-container">
                <span className='primaryText'>Get Started with <span className='orangeText'>Homyz</span></span>
                <span className='secondaryText'>Subscribe and find super attractive price quotes comparing to all other Real Estate agencies</span>
                <button className="button">
                    <a href="mailto:mahsalmenjoub@gmail.com">Get Started</a>
                </button>
            </div>
        </div>
    </section>
  );
}

export default GetStarted;
