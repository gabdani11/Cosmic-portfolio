import React from 'react'


const Cards = () => {
  return (
    <div>
        <div className='flex bg-gray-200 h-[100vh] w-full items-center justify-center'>
          <div className='bentogrid grid grid-cols-3 grid-rows-10 gap-4 h-[80%] w-[50%]'>
          <div className="container1 bg-[url(./assets/images/image3.gif)] bg-cover bg-center bg-no-repeat col-span-2 row-span-4 rounded-2xl shadow-[inset_0px_-300px_100px_-100px_#000000,_inset_0px_50px_60px_-20px_#000000] cursor-pointer"></div>
          <div className="container2 bg-[url(./assets/images/image5.jpg)] bg-cover bg-center bg-no-repeat col-span-1 row-span-6 rounded-2xl"></div>
          <div className="container3 bg-green-300 col-span-2 row-span-3 rounded-2xl">3</div>
          <div className="container4 bg-[url(./assets/images/image2.jpg)] bg-cover bg-center bg-no-repeat col-span-1 row-span-4 rounded-2xl"></div>
          <div className="container5 bg-[url(./assets/images/image7.gif)] bg-cover bg-center bg-no-repeat col-span-1 row-span-3 rounded-2xl"></div>
          <div className="container6 bg-[url(./assets/images/image6.gif)] bg-cover bg-center bg-no-repeat col-span-1 row-span-3 rounded-2xl"></div>
          </div>
        </div>
        

    </div>
  )
}

export default Cards