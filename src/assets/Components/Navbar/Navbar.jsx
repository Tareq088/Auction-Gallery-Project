import React from 'react';
import "./Navbar.css"

const Navbar = () => {
    return (
        <div>
            <div className="bg-base-100 shadow-sm">
                <div className='flex justify-between items-center px-5'>
                    <div className='nav-logo'>
                        <h1 className='font-bold text-2xl cursor-pointer'>Auction<span className='text-yellow-400'> Gallery</span></h1>
                    </div>
                    <div className='space-x-5 text-xl '>
                        <a href="">Home</a>
                        <a href="">Actions</a>
                        <a href="">Categories</a>
                        <a href="">How to Works</a>
                    </div>
                    <div className='flex justify-center'>
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle w-10 h-10 rounded-full bg-[#EBF0F5]">
                            <div className="indicator ">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> </svg>
                            <span className="badge badge-sm indicator-item">8</span>
                            </div>
                        </div>
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                            <div className="w-12 rounded-full">
                            <img
                                alt="Tailwind CSS Navbar component"
                                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;