import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Header = () => {
  return (
    <>
        <nav className='fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-xl z-20 border-b'>
            <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
                {/* Logo */}
                <Link href = {"/"} className = 'flex items-center '>
                    <Image src = "/Nexvents.png" alt="NexVent Logo" width={200} height={200} priority className='w-full h-15'/>
                </Link>
                {/* Search & location : Desktop only */}

                {/* right actions */}
            </div>

            {/* mobile search and locations - below header */}
        </nav>

        {/* Modals : pricing model & signin model */}
    </>
  )
}

export default Header