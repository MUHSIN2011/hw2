import React from 'react'

export default function Livel({ img, num, txt }) {
    return (
        <div className='flex items-center md:flex-row flex-col  mt-5'>
            <aside className='md:w-[60%]'>
                <img src={img} alt="" />
            </aside>
            <aside>
                <div className='flex md:flex-row flex-col gap-3 items-center md:w-[60%]'>
                    <h1 className='text-5xl font-black md:border-r-2 pr-3 text-green-500 border-gray-400'>{num}</h1>
                    <h1 className='font-black text-2xl'>{txt}</h1>
                </div><br />
                <div className='md:w-[90%]'>
                    <p>Okeypost поможет притвориться американцем и не переплачивать. Для этого нужно зарегистрироваться в нашем сервисе. После регистрации вам станут доступны два адреса в Англии, которые вы сможете указывать при оформлении заказов в интернет-магазинах.</p>
                </div>
            </aside>
        </div>
    )
}
