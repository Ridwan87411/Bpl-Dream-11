import React from 'react';
import { use } from 'react';
import { useState } from 'react';
import AvailablePlayer from './AvailablePlayer/AvailablePlayer';
import SelectedPlayers from './SelectedPlayers/SelectedPlayers';

const Player = ({ playerPromise , setCoins, Coins}) => {
    
    const Player = use(playerPromise);
    
    const [SelectType, setSelectType] = useState("Available");
    const [SelectedPlayer, setSelectedPlayer] = useState([]);
    return (
        <div className='container mx-auto my-[60px]'>

            <div className='flex justify-between items-center gap-4 mb-[20px]'>
                {SelectType === "Available" ? <h2 className='font-bold text-3xl'>Available Player </h2> : <h2 className='font-bold text-3xl'>Selected Player ({SelectedPlayer.length}/{Player.length}) </h2>}
                <div>
                    <button onClick={() => setSelectType("Available")} className={`btn rounded-r-none rounded-l-xl ${SelectType === "Available" ? "bg-[#E7FE29]" : "bg-red-200"}`}>
                        Available
                    </button>
                    <button onClick={() => setSelectType("Selected")} className={`btn  rounded-l-none rounded-r-xl ${SelectType === "Selected" ? "bg-[#E7FE29]" : "bg-red-200"}`}>
                        Selected({SelectedPlayer.length})
                    </button>
                </div>
            </div>
           



            {
                SelectType === "Available" ? (
                    <AvailablePlayer 
                    Player={Player} 
                    setCoins={setCoins} 
                    Coins={Coins}
                    setSelectedPlayer={setSelectedPlayer}
                    SelectedPlayer={SelectedPlayer}
                    />)  : (<SelectedPlayers SelectedPlayer = {SelectedPlayer} setSelectedPlayer={setSelectedPlayer} setCoins={setCoins} 
                    Coins={Coins}/>)         
             }
        </div>
    );
};

export default Player;