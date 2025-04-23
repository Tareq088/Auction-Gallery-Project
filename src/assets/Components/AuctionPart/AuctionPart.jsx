import React, { useState } from 'react';
import { CiHeart } from "react-icons/ci";

import Auctions from '../Auctions/Auctions';
import Favorite from '../Favorite/Favorite';
import { GiCannonShot } from 'react-icons/gi';
import { toast } from 'react-toastify';

const AuctionPart = () => {

    const [items, setItems] = useState([]);
    
    const handleItems =(auction) =>{
        setItems([...items, auction]);
    }
      

        // x button e click korle oi id related div ta delete hbe
    const handleDeleteId =(id)=>{
            const newShowId = items.filter(item => item.id !==id);
            setItems(newShowId);
            toast("Item deleted from Your Favorite Lists.");  
            }
                // heart button e click korle div change hobar jonno

                    // price gula jog korbo
    const [itemPrice, setItemPrice] = useState(0);

    const handleAddPrice = (price) =>{
        const pricesData = price.split(",");
        const priceWithoutComma = pricesData.join("");
        const TotalItemPrice = parseFloat(itemPrice) + parseFloat(priceWithoutComma);
        const parseFloatTotalItemPrice = parseFloat(TotalItemPrice).toFixed(2);
        setItemPrice (parseFloatTotalItemPrice);  
    }
                // x e click korle price kombe
    const handleSelectedItem = (item) =>{
        const deletePrice = parseFloat(item.currentBidPrice.split(",").join(""))
        setItemPrice(itemPrice-deletePrice);
    }

            // x button e click korle red heart Icon ta abar white hoye jabe
    const [clickedId, setClickedId] = useState("")
    const handleHeartButton =(id) =>{
        console.log("delete id:",id)
        setClickedId(id);
        
    }
    console.log("x clicked id:", clickedId);
 

       

    return (
        <div className='font-sora py-20 px-5 space-y-4 bg-slate-100'>
            <h4 className=' font-medium text-[#0E2954] text-3xl'> Active Auctions </h4>
            <p className='text-lg'>Discover and bid on extraordinary items</p>
            <div className='flex justify-between gap-2'>
                <div className="left-container w-[70%]">
                    <Auctions 
                    handleItems={handleItems}
                    handleAddPrice={handleAddPrice}
                    clickedId ={clickedId}
                    >
                    </Auctions>
                </div>

                <div className="right-container w-[30%] bg-white rounded-2xl ">
                    <Favorite 
                        items={items}
                        itemPrice={itemPrice}
                        handleSelectedItem={handleSelectedItem}
                        handleDeleteId={handleDeleteId}
                        handleHeartButton={handleHeartButton}
                        >
                    </Favorite>
                </div>
            </div>
        </div>
    );
};

export default AuctionPart;