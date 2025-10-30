import React from 'react'
import star from '../../assets/рейтинг.png'

export default function Product({img}) {
    return (
        <div className='flex items-center shadow-sm'>
            <div>
                <img className='w-full h-full' src={img} alt="" />
            </div>
            <div className='px-3 py-2 flex flex-col justify-between md:gap-20'>
                <aside>
                    <h1 className='font-bold'>NIKOLAY S</h1>
                    <img src={star} alt="" />
                    <p className='text-gray-500 mt-1.5'>Ваша доставка самая быстрая и дешёвая!!!</p>
                </aside>
                <aside>
                    <p><span className='font-bold'>Дата:</span>  16 Ноября 2021</p>
                    <p><span className='font-bold'>Город::</span>  Санкт-Петербург</p>
                </aside>
            </div>
        </div>
    )
}
