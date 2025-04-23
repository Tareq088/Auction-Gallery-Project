import React from 'react';
import { CiHeart } from "react-icons/ci";
import './Favorite.css';
// import { ToastContainer, toast } from 'react-toastify';

const Favorite = ({items,itemPrice, handleSelectedItem,handleDeleteId, handleHeartButton}) => {

    // const notify = () =>{
    //     toast("Item removed from Your Favorite Lists.");     
    // }

    return (
        <>
            <div className='flex justify-center gap-2 pt-3 pb-2'>
                <CiHeart size={25}/> 
                <p className='font-sora text-xl'>Favorite Items</p>
            </div>
            <hr className='text-gray-200'/>
                {
                    items.length==0 ?
                        (
                          <div className='flex flex-col items-center justify-center'>
                              <h2 className='font-bold text-2xl py-3'>No favorites yet</h2>
                              <p className='text-center'>Click the heart icon on any item <br /> to add it to your favorites</p>
                          </div>
                        )
                        : 
                            (
                                <div className='flex flex-col items-center justify-center'>
                                {
                                    items.map( item => 
                                        <div key ={item.id} className='flex gap-2 items-center border-2 rounded-lg border-black p-4 m-2'>
                                            <img className='w-18 h-17 border-2 border-black rounded-md' src={item.image}></img>
                                            <div className='flex flex-col'>
                                                <p className='ellipsis'>{item.title}</p>
                                                <p>$ {item.currentBidPrice}</p>
                                                <p>Bids: {item.bidsCount}</p>
                                            </div>
                                            <div onClick={()=>
                                                                {handleSelectedItem(item);
                                                                handleHeartButton(item.id);
                                                                handleDeleteId(item.id)}}> 
                                                <button  className='btn'>
                                                                    x
                                                </button> 
                                                {/* <ToastContainer/> */}
                                            </div>

                                        </div>
                                    )
                                }
                                </div>
                            )
                        
                }

            <hr className='text-gray-200 my-3'/>
            <div className='text-center pb-2'>
                <div className='flex justify-around'>
                    <p>Total bids Amount </p>
                    <p>$ {itemPrice}</p>

                </div>


            </div>
        </>
    );
};

export default Favorite;