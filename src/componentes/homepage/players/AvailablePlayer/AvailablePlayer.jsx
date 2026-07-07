import React from 'react';
import { FaUser } from "react-icons/fa";
import { FaFlag } from "react-icons/fa";
import Card from '../../../UI/Card';

const AvailablePlayer = ({ Player , setCoins , Coins, SelectedPlayer, setSelectedPlayer}) => {
    console.log(Player, "players");
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {
                Player.map((player) => {
                    return <Card key={player.id} player={player} setCoins={setCoins} Coins={Coins} SelectedPlayer={SelectedPlayer} setSelectedPlayer={setSelectedPlayer} />;
                })
            }
            </div>



        
</div>
    );
};

export default AvailablePlayer;