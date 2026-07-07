import React from 'react';
import { FaUser } from "react-icons/fa";
import { FaFlag } from "react-icons/fa";
import { toast } from 'react-toastify';

const Card = ({player, setCoins, Coins, SelectedPlayer, setSelectedPlayer}) => {
    const [isSelected, setIsSelected] = React.useState(false);
    const handleSelectPlayer = () => {
        let newCoins = Coins - player.price;
        if(newCoins >= 0){
            setCoins(Coins - player.price);
        }else{
            toast.error("You don't have enough coins to select this player.");
            return;
            
        }
        
        toast.success(`You have selected ${player.playerName} for $${player.price}`);
        setIsSelected(true); 
        setSelectedPlayer([...SelectedPlayer, player]);
        
        
    };
    return (
       <div className="card bg-base-100 shadow-sm">
         <figure className="h-90 w-full overflow-hidden">
           <img
             src={player.image}
             alt="Shoes" 
             className="w-full h-full object-cover"/>
         </figure>
         <div className="card-body">
           <h2 className="card-title"><FaUser />{player.playerName}</h2>
           <div className="flex justify-between items-center gap-2">
               <div className="flex items-center gap-2">
                   <FaFlag />
                   <p>{player.country}</p>
       
               </div>
               <button className="btn btn-ghost">{player.playerType}</button>
           </div>
             <div className="divider"></div>
             <h2 className= "font-bold">Rating: {player.rating}</h2>
             <div className="flex justify-between items-center gap-24 font-bold">
               <p>{player.battingStyle}</p>
               <p className="text-right">{player.bowlingStyle}</p>
             </div>
       
           
           <div className="card-actions justify-between items-center">
               <p className="font-semibold">Price : ${player.price}</p>
             <button className="btn " onClick={handleSelectPlayer} disabled={isSelected ? true : false}>
               {isSelected  ? "Selected" : "Choose Player"}
             </button>
           </div>
         </div>
               </div>
    );
};

export default Card;