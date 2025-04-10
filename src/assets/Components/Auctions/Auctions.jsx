import React, {useState, useEffect} from 'react';
import { CiHeart } from "react-icons/ci";
import './Auctions.css'
import Auction from '../Auction/Auction';

const Auctions = ({handleItems, handleAddPrice,handleToggle}) => {
    const [auctions, setAuctions] = useState([]);
    useEffect( ()=>{ 
        fetch("auction.json")
            .then (res => res.json())
            .then (data=>setAuctions(data))
    }, [auctions])
    // console.log(auctions)
    // console.log(auctions.length)
    return (
        <div>
            <div className="overflow-x-auto bg-white rounded-2xl">
                <table className="table">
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
                    {/* row */}
                    
                    {auctions.map(auction => 
                        <Auction 
                            key={auction.id} 
                            handleItems={handleItems}
                            handleAddPrice={handleAddPrice}
                            handleToggle={handleToggle}
                            auction={auction}>
                        </Auction>
                    // {auctions.map(auction => 
                    // <tr>
                    //     <td className='flex items-center gap-2'>
                    //         <img className='w-10 h-10' src={auction.image} alt="" />
                    //         {auction.title}
                    //         </td>
                    //     <td>$ {auction.currentBidPrice}</td>
                    //     <td>{auction.timeLeft}</td>
                    //     <td><button><CiHeart /></button></td>
                    // </tr>
                    // )}

                    )}
                    </tbody>
                </table>
                
            </div>


            
        </div>
    );
};

export default Auctions;