import React from 'react'
import './header.css'

const Header = () => {
  return (
    <div className='header h-[34vw] my-8 mx-auto bg-[url("/header_img.png")] bg-no-repeat bg-contain relative'>
        <div className="header-contents">
            <h2>Order your favourite food here.</h2>
            <p className="text-white text-[1vw]">Hundreds of flavors under one roof.</p>
            <button className="border-none text-[#747474] font-medium py-[1vw] px-[2.3vw] bg-white cursor-pointer">View Menu</button>
        </div>
    </div>
  )
}

export default Header