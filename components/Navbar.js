import React from 'react'
import Image from "next/image"
import Link from 'next/link'
const Navbar = () => {
    return (
        <div className=' bg-amber-500 p-2'>
            <div className='flex justify-between items-center w-[94%] m-auto'>
                <div><Image
                    className='rounded-4xl'
                    src="/images/logo.webp"
                    alt="Logo"
                    width={60}
                    height={50}
                />
                </div>
                <div className='flex justify-center gap-3 text-amber-50 text-[20px]'>
                    <Link className='text-white-500 hover:underline transition-colors duration-300' href="/">Home</Link>
                    <Link className='text-white-500 hover:underline transition-colors duration-300' href="/about">About</Link>
                    <Link className='text-white-500 hover:underline transition-colors duration-300' href="/contact">Contact</Link>
                </div>
            </div>

        </div >
    )
}

export default Navbar