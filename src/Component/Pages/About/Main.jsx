import React from 'react'
import Btngreen from '../../comps/Btngreen'
import Livel from '../../comps/Livel'
import img1 from '../../../assets/01 1.png'
import img2 from '../../../assets/02 1.png'
import img3 from '../../../assets/03 1.png'

export default function Main() {
    return (
        <main className='md:px-0 px-5'>
            <section className="bg-gradient-to-r max-w-[1400px] m-auto my-10  from-[#5957A6] to-[#42B1E5] md:py-10 px-5 py-5 rounded-3xl md:px-15 md:gap-0 gap-10 flex md:flex-row flex-col-reverse items-center">
                <aside className='flex flex-col gap-5 md:w-[50%]'>
                    <div className='md:w-[600px] text-white flex flex-col gap-3 items-start'>
                        <p>Главная  /  Как покупать</p>
                        <h1 className='md:text-3xl text-3xl font-bold  font-sans'>Научим покупать вВеликобритании!</h1>
                        <p className='font-bold text-[18px]'>и экономить до 70%</p>
                        <Btngreen text={"Подписаться"} />
                    </div>
                </aside>
            </section><br /><br />

            <section className='max-w-[1300px] m-auto'>
                <div className='md:w-[57%]'>
                    <h1 className='text-3xl font-black'>Покупать в Великобритании очень просто</h1><br />
                    <p>Английские магазины не доставляют в Россию, но это не проблема. С OkeyPost можно покупать по лучшим ценам и экономить на доставке. Мы получим ваши посылки, надежно упакуем и отправим их к вам домой.</p>
                </div>
                <div>
                    <Livel num={"01"} img={img1} txt={"Получаем адрес для покупок в магазинах Великобритании "}/>
                    <Livel num={"02"} img={img2} txt={"Идём за покупками в онлайн-магазины"}/>
                    <Livel num={"03"} img={img3} txt={"Следим за перемещением посылки до склада"}/>
                    <Livel num={"04"} img={img1} txt={"Оплачиваем доставку и покупки отправляются домой"}/>
                    <Livel num={"05"} img={img1} txt={"Получаем посылку и спешим сделать новый заказ"}/>
                </div>
            </section>

            <section className="bg-gradient-to-r max-w-[1400px] m-auto my-10  from-[#5957A6] to-[#42B1E5] md:py-10 px-5 py-5 rounded-3xl md:px-15 md:gap-0 gap-10 flex md:flex-row flex-col-reverse items-center">
                <aside className='flex flex-col gap-5 md:w-[50%]'>
                    <div className='md:w-[600px] text-white flex flex-col gap-3 items-start'>
                        <h1 className='md:text-2xl text-3xl font-bold  font-sans'>Остались вопросы? Спросите нас в соцсетях!</h1>
                    </div>
                </aside>
            </section><br /><br />
        </main>
    )
}
