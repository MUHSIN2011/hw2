import React from "react";


export default function Coments({ img }) {
    return (
        <div className='md:w-100 shadow-sm rounded-2xl py-4 px-3'>
            <img src={img} alt="" /><br />
            <div>
                <h1 className='font-bold text-[17px]'>Больше не значит дороже</h1><br />
                <p>С ростом веса посылки цена за каждые 0.5 кг уменьшается в прогрессии.</p>
            </div>
        </div>
    );
}
