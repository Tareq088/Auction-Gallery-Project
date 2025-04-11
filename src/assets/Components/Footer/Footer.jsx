import React from 'react';

const Footer = () => {
    return (
            <div className='flex flex-col items-center py-20 gap-2'>
                <div>
                <h1 className='font-bold text-4xl'>Auction<span className='text-yellow-400'> Gallery</span></h1>
                </div>
            
                <div className='space-x-2 text-2xl'>
                    <a href="">Bid.</a>
                    <a href="">Win.</a>
                    <a href="">Own.</a>
                </div>
                <div className='space-x-5 text-lg '>
                            <a href="">Home</a>
                            <a href="">Actions</a>
                            <a href="">Categories</a>
                            <a href="">How to Works</a>
                </div>
                <div>
                    <p>© 2025 AuctionHub. All rights reserved.</p>
                </div>
            </div>
    );
};

export default Footer;