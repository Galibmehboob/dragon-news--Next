import React from 'react';

import Image from 'next/image';
import userAvatar from '@/assets/user.png'
import NavLink from './Navlink';

const Navbar = () => {
    return (
        <nav className="  px-6 py-4 w-7xl mx-auto mt-5 flex justify-between">

            <div className="flex mx-auto gap-6 text-lg items-center justify-center">
                <NavLink href="/" className="">
                    Home
                </NavLink>
                <NavLink href="/about" className="">
                    About
                </NavLink>
                <NavLink href="/career" className="text-purple-600">
                    Career
                </NavLink>
            </div>
            <div className='flex gap-3'>
                <Image src={userAvatar} width={40} height={40} alt='userAvatar'></Image>
                <button className='btn bg-gray-800 text-white'>LogIn</button>
            </div>
        </nav>
    );
};

export default Navbar;