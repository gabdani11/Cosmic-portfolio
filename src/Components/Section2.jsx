import React from 'react'
import '../index.css'
import gsap from 'gsap'
import { SplitText } from "gsap/SplitText";
import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../App.css';
import stars from '/background3.png';
import stars2 from '/background5.png';
import patten from '../assets/images/image6.gif';





const Section2 = () => {
    

 useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);
  gsap.registerPlugin(SplitText);
  
 
  // Hero heading animates on load
  const splitHero = new SplitText(".portfolio", { type: "lines, words, chars" });

  gsap.from(splitHero.chars, {
    duration: 2,
    y: 300,
    ease: "power4.out",
    stagger: 0.12,
  });

   gsap.to(".container0", {
    duration: 10,
    height: "0vh",
    ease: "power1.in",
    scrollTrigger: {
      trigger: ".container0",
      start: "top 40%",
      end: "top 10%",
      scrub: 1,
      toggleActions: "play none none reverse",
      
    }
  });
  // Layer 1 rotation
gsap.to(".stars", {
  duration: 200,
  rotate: 360,
  repeat: -1,
  ease: "none", // constant speed
  transformOrigin: "50% 50%",
  force3D: true
});

// Layer 1 scale breathing
gsap.to(".stars", {
  duration: 20,
  scale: 1.35,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

// Layer 2 rotation (opposite direction, slower)
gsap.to(".stars2", {
  duration: 300,
  rotate: 360, // opposite
  repeat: -1,
  ease: "none",
  transformOrigin: "50% 50%",
  force3D: true
});

// Layer 2 scale breathing
gsap.to(".stars2", {
  duration: 25,
  scale: 1.35,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});


}, []);

  return (
    <div>

      <div id='background2' className='main h-[100vh] bg-black overflow-hidden relative'> {/*page div*/}
        
      <div className='container0 text-white main flex flex-col h-[100vh] w-full items-center justify-between bg-amber-50 overflow-hidden'>{/*text div that disappear*/}
        <h1 className='portfolio text-black text-[30rem] relative translate-y-[-24.5rem] overflow-hidden'>Portfolio</h1>
        
        
          
        </div>
        {/*background star*/}
        <img className='stars absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[1.3]' src={stars} alt="backgroundstars" />
        <img className='stars2 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[1.3]' src={stars2} alt="backgroundstars" />

        {/*Contents*/}
        
        </div>
      


    </div>
  )
}

export default Section2