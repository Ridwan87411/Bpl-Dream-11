import React from 'react';

import { MdDelete } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";

const SelectedPlayers = ({ SelectedPlayer, setSelectedPlayer ,setCoins, Coins}) => {
    const handleDeletePlayer = (player) => {
        // Implement the logic to delete the player from the selected list
        console.log(`Deleting player: ${player.playerName}`);
        const updatedSelectedPlayers = SelectedPlayer.filter((SelectedPlayer) => SelectedPlayer.playerName !== player.playerName);
        console.log(updatedSelectedPlayers, "updatedSelectedPlayers");
        setSelectedPlayer(updatedSelectedPlayers);
        setCoins(Coins + player.price);
        
    }
    
    return (
        <div>
           <div className='space-y-5'>
             {SelectedPlayer.length === 0 ?
             <div className='h-[400px] flex flex-col justify-center items-center gap-4'>
                <h2 className='font-bold text-3xl'>No Player Selected</h2>
                <p className='text-gray-500'>Please select a player from the available players list.</p>
             </div> : SelectedPlayer.map((player, index) => {
                return <div key={index} className='flex justify-between items-center gap-4 border p-4 rounded-lg mb-4'>
                    <div className='flex items-center gap-4'>
                        <img src={player.image} alt={player.playerName} className='w-16 h-16 rounded-md' />
                        <div>
                            <h2 className='flex items-center gap-2 font-semibold text-xl'><FaRegUser />{player.playerName}</h2>
                            <p>{player.playerType}</p>
                        </div>

                    </div>
                    <button className= 'btn text-red-500' onClick={() => handleDeletePlayer(player)}>
                        <MdDelete />
                    </button>


                </div>
            })}
           </div>
        </div>
    );
};

export default SelectedPlayers;