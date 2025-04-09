import React from 'react';
import './Banner.css'

const Banner = () => {
    return (
        <div className='banner-section text-white space-y-5 pl-10'>
            <h2 className='font-semibold text-4xl pt-45'>Bid on Unique Items from  <br /> around the World</h2>
            <p>Discover rare collectibles, luxury goods, and vintage <br /> treasures in our curated auctions.</p>
            <button className='btn rounded-full'>Explore Auctions</button>

        </div>
    );
};

export default Banner;