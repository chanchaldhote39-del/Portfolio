

import React, { useState } from 'react'
import { FaBars } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'

const Navbar = () => {

  const [showMenu, setShowMenu] = useState(false)

  return (
    <nav className='fixed w-full z-50 bg-gradient-to-br from-[#020617] via-[#0a0f2c] to-[#020617] backdrop-blur-sm py-4 px-8 shadow-lg'>
      
      <div className='container mx-auto flex justify-between items-center'>
        
        {/* Logo */}
        <a href="#home" className='text-3xl font-bold text-white'>
          Chanchal
          <span className='text-fuchsia-600'>Dhote</span>
        </a>

        {/* Desktop Menu */}
        <div className='hidden md:flex space-x-10'>
          {["home","about","skills","projects","education","contact"].map((item)=>(
            <a
              key={item}
              href={`#${item}`}
              className='relative text-white/80 hover:text-fuchsia-400 group'
            >
              <span className='capitalize'>{item}</span>
              <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-fuchsia-500 group-hover:w-full transition-all'></span>
            </a>
          ))}
        </div>

        {/* Mobile Button */}
        <div className='md:hidden text-white'>
          {
            showMenu
              ? <FaXmark onClick={()=>setShowMenu(false)} className='text-2xl cursor-pointer'/>
              : <FaBars onClick={()=>setShowMenu(true)} className='text-2xl cursor-pointer'/>
          }
        </div>

      </div>

      {/* Mobile Menu */}
      {
        showMenu && (
          <div className='md:hidden mt-4 bg-[#020617] h-screen flex flex-col justify-center items-center gap-6'>
            {["home","about","skills","projects","education","contact"].map((item)=>(
              <a
                key={item}
                href={`#${item}`}
                onClick={()=>setShowMenu(false)}
                className='text-lg text-white/80 hover:text-fuchsia-400'
              >
                {item}
              </a>
            ))}
          </div>
        )
      }

    </nav>
  )
}

export default Navbar