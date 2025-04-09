import React from 'react';
import { CiHeart } from "react-icons/ci";

const Auction = () => {
    return (
        <div className='font-sora py-20 px-5 space-y-4 bg-slate-100'>
            <h4 className=' font-medium text-[#0E2954] text-3xl'> Active Auctions </h4>
            <p className='text-lg'>Discover and bid on extraordinary items</p>
            <div className='flex justify-between gap-2'>
                <div className="left-container w-[70%]">
                    <div className="overflow-x-auto bg-white rounded-2xl">
                        <table className="table ">
                            {/* head */}
                            <thead>
                            <tr>
                                
                                <th>Items</th>
                                <th>Current Bid</th>
                                <th>Time Left</th>
                                <th>Bid Now</th>
                            </tr>
                            </thead>
                            <tbody>
                            {/* row 1 */}
                            <tr>
                                <td>Cy Ganderton</td>
                                <td>Quality Control Specialist</td>
                                <td>Blue</td>
                            </tr>
                            {/* row 2 */}

                            {/* row 3 */}

                            </tbody>
                        </table>
                        <CiHeart />
                    </div>
                </div>
                <div className="right-container w-[30%] bg-white rounded-2xl">
                        hgfhfgghf
                </div>
            </div>
        </div>
    );
};

export default Auction;