import React from 'react'

export default function Nabors({img,text,size ,sizetxt}) {
    return (
        <div className='flex items-center transition-colors ease-in-out gap-3 hover:bg-[#F2F6FC] px-3 rounded-2xl py-3'>
            <img src={img} alt="" />
            <h1 style={{fontSize:size,width:sizetxt}} className='text-[17px] font-black'>{text}</h1>
        </div>
    )
}
