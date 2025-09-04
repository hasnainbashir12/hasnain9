import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='flex justify-end items-end gap-4 p-4 bg-slate-300'>
    
      <Link href="/">home</Link>
        <Link href="/about">about</Link>
        <Link href="/contact">contact</Link>
    </div>
  )
}

export default Navbar
