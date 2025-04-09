import React from 'react';
import { CiHeart } from "react-icons/ci";

const Auction = ({auction}) => {
    // console.log(auction);
    const {image,title,currentBidPrice,timeLeft} = auction;
    return (
        <>
            <tr>
                <td className='flex items-center gap-2'>
                    <img className='w-10 h-10' src={image} alt="" />
                    {title}
                    </td>
                <td>$ {currentBidPrice}</td>
                <td>{timeLeft}</td>
                <td className='flex justify-center'><button className='cursor-pointer'><CiHeart size={25}/></button></td>
            </tr>
        </>
    );
};

export default Auction;