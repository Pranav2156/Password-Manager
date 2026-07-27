import React from 'react'
import logo from '../assets/Logo.png'
import lock from '../assets/lock.svg'

const Navbar = () => {
  return (
    <nav className='bg-black text-white flex justify-between px-10 py-4 border-b border-purple-800'>
      <div className='flex gap-2'>
     <img src={lock} width={50} className='' />
     <div className='mt-3.5'>
      Password Manager
     </div>
     </div>
      <div className='text-white flex gap-4 mt-3.5'>
        <a href="/" className='hover:font-bold'>Home</a>
        <a href="#" className='hover:font-bold'>About</a>
        <a href="#" className='hover:font-bold'>More info</a>
        <a href="#" className='hover:font-bold'>Contact Us</a>
      </div>
    </nav>
  )
}

export default Navbar
