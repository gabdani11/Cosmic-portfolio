import React from 'react'
import './index.css'
import './App.css'
import gsap from 'gsap'
import { SplitText } from "gsap/SplitText";
import { useEffect } from 'react';
import Banner from './Components/Banner.jsx';
const App = () => {
  gsap.registerPlugin(SplitText);

 useEffect(() => {
  gsap.registerPlugin(SplitText);

  // Hero heading animates on load
  const splitHero = new SplitText(".hero-heading", { type: "lines, words, chars" });

  gsap.from(splitHero.chars, {
    duration: 2,
    y: 300,
    ease: "power4.out",
    stagger: 0.12,
  });

  // Navbar item hover animations
  const navbarItems = document.querySelectorAll(".navbar-items");

  navbarItems.forEach((item) => {
    const splitNav = new SplitText(item, { type: "chars" });

    item.addEventListener("mouseenter", () => {
      gsap.fromTo(
        splitNav.chars,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
          stagger: 0.03,
          
        }
      );
    });
  });
}, []);


  return (
    <div>
  <div className='main h-[80vh] w-full flex flex-col items-center justify-between overflow-hidden bg-[url(/image11.jpg)] bg-cover bg-center bg-no-repeat'>
        <div className="navbar w-full">
          <ul className='navbar-list text-neutral-500 text-[18px] flex justify-between p-2 font-sans'>
            <li className='navbar-items cursor-pointer overflow-hidden'><a href='#'>Home</a></li>
            <li className='navbar-items cursor-pointer overflow-hidden'><a href='#'>About</a></li>
            <li className='navbar-items cursor-pointer overflow-hidden'><a href='#'>Project</a></li>
            <li className='navbar-items cursor-pointer overflow-hidden'><a href='#'>Contact</a></li>
          </ul>
        </div>
        <div className='hero'>
        <h1 className='hero-heading text-neutral-50 text-[30rem] leading-[0.8] overflow-hidden relative translate-y-[10rem]'>Portfolio</h1>
        </div>
      </div>
      <Banner />

    </div>
  )
}

export default App