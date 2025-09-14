import React, {useState} from 'react';
import "./Values.css";
// Accordion Library
import {Accordion, AccordionItem, AccordionItemHeading, 
    AccordionItemButton, AccordionItemPanel, 
    AccordionItemState} from "react-accessible-accordion"; // built-in React library
import "react-accessible-accordion/dist/fancy-example.css";
import { MdOutlineArrowDropDown } from 'react-icons/md';

import data from "../../utils/accordion";

const Values = () => {
  return (
    <section className='v-wrapper'>
        <div className="paddings innerWidth flexCenter v-container">
            {/* left part */}
            <div className="v-left">
                <div className="image-container">
                    <img src="./value.png" alt="values" />
                </div>
            </div> 

            {/* right part */}
            <div className="v-right flexColStart">
                <span className='orangeText'>Our Values</span>
                <span className='primaryText'>Values we offer to you</span>
                <span className='SecondaryText'>We're always ready to help providing the best services for you.
                    <br /> We beleive a good place to live in can make you live better.
                </span>

                 <Accordion 
                    className='accordion'
                    allowMultipleExpanded={false}
                    preExpanded={[0]} // first elt
                    >
                        {
                            data.map((item, i) => {
                                const [className, setClassName] = useState("expanded");
                                return (
                                    <AccordionItem className={`accordionItem ${className}`} key={i} uuid={i}>
                                        <AccordionItemHeading>
                                            <AccordionItemButton className='accordionButton flexCenter'>

                                                <AccordionItemState>
                                                    {({expanded}) => 
                                                        expanded 
                                                            ? setClassName("expanded") 
                                                            : setClassName("collapsed")
                                                    }
                                                </AccordionItemState>

                                                <div className="flexCenter icon">{item.icon}</div>
                                                <span className="primaryText">{item.heading}</span>
                                                <div className="flexCenter icon">
                                                    <MdOutlineArrowDropDown size={20}></MdOutlineArrowDropDown>
                                                </div>
                                            </AccordionItemButton>
                                        </AccordionItemHeading>

                                        <AccordionItemPanel>
                                            <p className="secondaryText">{item.detail}</p>
                                        </AccordionItemPanel>
                                    </AccordionItem>
                                );
                            })
                        }

                 </Accordion>
            </div>
        </div>
    </section>
  );
}

export default Values;
