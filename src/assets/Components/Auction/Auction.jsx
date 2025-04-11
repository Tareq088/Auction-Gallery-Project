import React, { useState } from 'react';
// import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css'
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faHeart } from '@fortawesome/free-solid-svg-icons';

import './Auction.css'

const Auction = ({auction,handleItems,handleAddPrice,handleToggle}) => {
    // console.log(auction);
    const {image,title,currentBidPrice,timeLeft} = auction;
    const [clicked, setClicked] = useState(false);
    // const toggleClick = ( ) =>{
    //     setClicked(!clicked);   
    // }
    const toastClick = () =>{
        toast("Item added to Your Favorite Lists.");     
    }
    // console.log(clicked)

    return (
        <>
            <tr className='border-t-2'>
                <td className='flex items-center gap-2'>
                    <img className='w-10 h-10' src={image} alt=""/>
                    {title}
                    </td>
                <td>$ {currentBidPrice}</td>
                <td>{timeLeft}</td>
                <td className='flex justify-center'>
                

                    <div className=''  
                    onClick={() =>{setClicked(!clicked); 
                                    toastClick();
                                    handleToggle();
                                    handleItems(auction)
                                    handleAddPrice(auction.currentBidPrice)}}> 
                    <button disabled={clicked}> 
                        <FaHeart  size={20} 
                        style={{fill:clicked? "red" : "gray" ,
                                cursor: clicked? "not-allowed" :"pointer",
                        } }/>
                    </button>

                    <ToastContainer/>
                    {/* <FontAwesomeIcon icon={faHeart} /> */}
                    </div>
                </td>
            </tr>
        </>
    );
};

export default Auction;