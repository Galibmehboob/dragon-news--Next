import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSideBar = () => {
    return (
        <div className='space-y-2'>
            <h2>Login With</h2>
            <button className='flex gap-2 items-center btn border-blue-500   text-blue-600 '><FaGoogle />Login With Google</button>
            <button className='flex gap-2 items-center btn border-black '><FaGithub />Login With Github</button>
        </div>
    );
};

export default RightSideBar;