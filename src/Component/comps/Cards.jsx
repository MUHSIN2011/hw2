import React from 'react'

export default function Cards({img}) {
  return (
    <div className='w-80 shadow-sm rounded-2xl py-3'>
        <img className='w-full' src={img} alt="" />
        <div className='px-5'>
            <h1 className='font-bold text-[18px]'>вы ВЫБИРАЕТЕ ТОВАР</h1><br />
            <p>в английском магазине, оплачиваете и указываете <span>адрес склада</span>  OkeyPost</p>
        </div>
    </div>
  )
}
