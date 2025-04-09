import React from 'react';

import Auctions from '../Auctions/Auctions';

const AuctionPart = () => {



    return (
        <div className='font-sora py-20 px-5 space-y-4 bg-slate-100'>
            <h4 className=' font-medium text-[#0E2954] text-3xl'> Active Auctions </h4>
            <p className='text-lg'>Discover and bid on extraordinary items</p>
            <div className='flex justify-between gap-2'>
                <div className="left-container w-[70%]">
                    <Auctions></Auctions>

                </div>
                <div className="right-container w-[30%] bg-white rounded-2xl">
                        hgfhfgghf
                </div>
            </div>
        </div>
    );
};

export default AuctionPart;