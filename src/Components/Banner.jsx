import React from 'react'
import '../index.css'
import gsap from 'gsap'
import { SplitText } from "gsap/SplitText";
import { useEffect } from 'react';



const Banner = () => {
    gsap.registerPlugin(SplitText);

 useEffect(() => {
  gsap.registerPlugin(SplitText);

  // Hero heading animates on load
  const splitHero = new SplitText(".portfolio", { type: "lines, words, chars" });

  gsap.from(splitHero.chars, {
    duration: 2,
    y: 300,
    ease: "power4.out",
    stagger: 0.12,
  });

}, []);

  return (
    <div>
      <div className=' text-white main flex flex-col h-[100vh] w-full items-center justify-between bg-amber-50 overflow-hidden'>
        <h1 className='portfolio text-black text-[30rem] relative translate-y-[-24.5rem] overflow-hidden'>Portfolio</h1>
        
        <div className='h-[30rem] w-[22rem] bg-[image:url("./assets/image1.jpg")] bg-cover bg-center rounded-[10px] border-2 border-black flex flex-col justify-between px-3 p-1.5 hover:shadow-[inset_0px_-300px_100px_-100px_#000000,_inset_0px_50px_60px_-20px_#000000] transition-shadow duration-800 ease-in-out cursor-pointer'>
          <div>
            <h2 className='font-playfair1 font-normal text-[18px]'>Work fast Live slow</h2>
          </div>
          <div className='h-[30%] flex flex-col justify-between'>

            <div>
              <h1 className='font-serif text-[20px] font-extralight'>Create your digital reality.</h1>
              <p className='font-sans text-[11px] leading-2 text-neutral-400'>From nothing to everything.let's bring your vision to life </p>
              <div className='flex bg-[#553c32] w-[100px] text-[11px] mt-2 justify-center p-1 rounded-full shadow-[inset_0_3px_2px_-2px_#FFFFFF,_inset_0_-10px_10px_-5px_#000000] text-neutral-300
              '>Send a message</div>
            </div>

            <div className='flex justify-between text-neutral-400'>
              <div className='text-[11px]'>daniel.design</div>
              <div className='text-[11px]'>web- product- brand-</div>
            </div>

          </div>
        </div>
      </div>


    </div>
  )
}

export default Banner