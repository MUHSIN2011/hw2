import React from 'react'
import Btngreen from '../../comps/Btngreen'
import img1 from '../../../assets/Иллюстрация.png'
import Swipper1 from '../../Swipper1/Swipper1'
// import Swipper from '../../Swipper/Swipper'
import Nabors from '../../comps/Nabors';
import img11 from '../../../assets/Иконка.png';
import img2 from '../../../assets/Иконка (1).png';
import img3 from '../../../assets/Иконка (2).png';
import img4 from '../../../assets/Иконка (3).png';
import img5 from '../../../assets/Иконка (4).png';
import img6 from '../../../assets/Иконка (5).png';
import img7 from '../../../assets/Иконка (6).png';
import img8 from '../../../assets/Иллюстрация (1).png';
import img9 from '../../../assets/Иллюстрация (2).png';
import img10 from '../../../assets/Слой 2.png';
import img12 from '../../../assets/Иконка (7).png';
import img13 from '../../../assets/фон (2).png';

import DeliveryOptions from '../../comps/Tabl';
import Tabl from '../../comps/Tabl';
import Cards from '../../comps/Cards';
import Coments from '../../comps/coments';
import Product from '../../comps/Product';

export default function Main() {
    return (
        <main>
            <section className='md:px-10 px-4 mt-5'>
                <section className="bg-gradient-to-r max-w-[1500px] m-auto  from-[#5957A6] to-[#42B1E5] md:py-10 px-5 py-5 rounded-3xl md:px-15 md:gap-0 gap-10 flex md:flex-row flex-col-reverse items-center">
                    <aside className='flex flex-col gap-5 md:w-[60%]'>
                        <div className='md:w-[600px]'>
                            <h1 className='md:text-6xl text-3xl font-bold text-white font-sans'>Доставка товаров из Великобритании в Россию</h1>
                        </div>
                        <div className='md:w-[500px]'>
                            <p className='text-gray-300'>Начните экономить до 80% на шопинге. Регистрируйтесь в OkeyPost, чтобы покупать со скидками в UK одежду, обувь, гаджеты известных брендов и безопасно отправлять вещи в Россию.</p>
                        </div>
                        <div>
                            <Btngreen text={"Получить адрес в UK"} />
                        </div>
                    </aside>

                    <aside className='md:w-[40%]'>
                        <img src={img1} alt="" />
                    </aside>
                </section>

                <section className='mt-10 flex flex-col gap-10 max-w-[1300px] m-auto'>
                    <div>
                        <h1 className='text-3xl font-bold w-100'>Насколько выгодно покупать?</h1><br /><br />
                        <div className='grid md:grid-cols-6 grid-cols-1'>
                            <Nabors img={img11} text={"Одежда"} />
                            <Nabors img={img2} text={"Электроника"} />
                            <Nabors img={img3} text={"Аксессуары"} />
                            <Nabors img={img4} text={"детей"} />
                            <Nabors img={img5} text={"спорта"} />
                            <Nabors img={img6} text={"Косметика"} />
                        </div>
                    </div>
                    <section>
                        <Swipper1 />
                    </section><br />
                    <div className='shadow-2xl flex md:flex-row flex-col justify-center  gap-10 max-w-[1000px] md:px-10 px-14 py-2 rounded-2xl m-auto'>
                        <div className='md:border-0 border-b-2 border-gray-400'>
                            <Nabors img={img7} size={"13px"} sizetxt={"150px"} text={"Экономия до 70%"} />
                        </div>
                        <div className='md:border-0 border-b-2 border-gray-400'>
                            <Nabors img={img6} size={"13px"} sizetxt={"150px"} text={"Только подлинная продукция"} />
                        </div>
                        <div className='md:border-0 border-b-2 border-gray-400'>
                            <Nabors img={img6} size={"13px"} sizetxt={"150px"} text={"Оперативная доставка"} />
                        </div>
                        <Nabors img={img6} size={"13px"} sizetxt={"150px"} text={"Огромный выбор товаров"} />
                    </div>
                </section><br /><br />

                <section className="bg-gradient-to-r max-w-[1500px] m-auto  from-[#5957A6] to-[#42B1E5] md:py-10 px-5 py-5 rounded-3xl md:px-15 md:gap-0 gap-10 flex md:flex-row-reverse flex-col-reverse items-center">
                    <aside className='flex flex-col gap-5 md:w-[50%]'>
                        <div className='md:w-[600px]'>
                            <h1 className='md:text-2xl text-3xl font-bold text-white font-sans'>Поручите нашим мастерам шопинга оформить заказы в английских магазинах и освободите время для более важных дел.</h1>
                        </div>
                        <div className='md:w-[500px]'>
                            <p className='text-gray-300'>Начните экономить до 80% на шопинге. Регистрируйтесь в OkeyPost, чтобы покупать со скидками в UK одежду, обувь, гаджеты известных брендов и безопасно отправлять вещи в Россию.</p>
                        </div>
                        <div>
                            <Btngreen text={"Получить адрес в UK"} />
                        </div>
                    </aside>

                    <aside className='md:w-[40%]'>
                        <img src={img8} alt="" />
                    </aside>
                </section><br /><br />


                <section className='flex md:items-start items-center gap-10 flex-col max-w-[1300px] m-auto md:px-0 '>
                    <div>
                        <h1 className='text-2xl font-black md:w-150'>OkeyPost удобная и быстрая доставка посылок из Великобритании </h1>
                    </div>
                    <div className='md:w-2xl'>
                        <p>Рассчитайте стоимость доставки из Англии к вам домой. Мы получим ваши посылки на складе, при необходимости объединим несколько доставок в одну и отправим их к вам надежно упакованными.</p>
                    </div>

                    <div className='flex flex-col md:items-start items-center shadow-2xl  rounded-2xl md:px-10 px-10 py-5 md:w-330 w-90'>
                        <div className='flex md:flex-row flex-col  items-start  md:gap-45'>
                            <div className='md:w-20 my-3'>
                                <p className='font-black'>Страна:</p>
                                <input className='border-b-2 px-2 mt-3' placeholder='Россия' type="text" />
                            </div>
                            <div className='md:w-20 my-3'>
                                <p className='font-black'>Город:</p>
                                <input className='border-b-2 px-2 mt-3' placeholder='Москва' type="text" />
                            </div>
                            <div className='w-20  my-3'>
                                <p className='font-black'>Индекс:</p>
                                <input className='border-b-2 px-2 mt-3' placeholder='Введите индекс' type="text" />
                            </div>
                            <div className='w-20 my-3'>
                                <p className='font-black'>посылки:</p>
                                <input className='border-b-2 px-2 mt-3' placeholder='0,5' type="text" />
                            </div>
                            <div className='w-20 my-3'>
                                <p className='font-black'>посылки:</p>
                                <input className='border-b-2 px-2 mt-3' placeholder='0,5' type="text" />
                            </div>
                        </div><br />
                        <div>
                            <Btngreen text={"Рассчитать"} />
                        </div>
                    </div>

                </section>

                <section className=" rounded-2xl p-2 md:p-8 w-full max-w-[1300px] mx-auto  my-10">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">Варианты доставки</h2>
                    <div className="flex flex-col  gap-6">
                        <Tabl img={img2} txt={"Почта России"} />
                        <Tabl img={img2} txt={"Почта России"} />
                        <Tabl img={img2} txt={"Почта России"} />
                    </div>
                </section>

                <section className=" rounded-2xl px-2 md:p-8 w-full max-w-[1300px] mx-auto  my-10">
                    <h2 className="text-[18px] md:text-3xl md:w-120 font-bold mb-6 text-gray-800">4 простых шага для ваших покупок в Великобритании </h2>
                    <div className="grid md:grid-cols-4 grid-cols-1  md:gap-10 gap-6">
                        <div className='md:flex'>
                            <Cards img={img9} />
                        </div>
                        <div className='md:flex'>
                            <Cards img={img9} />
                        </div>
                        <div className='md:flex hidden'>
                            <Cards img={img9} />
                        </div>
                        <div className='md:flex hidden'>
                            <Cards img={img9} />
                        </div>
                    </div><br />
                    <div>
                        <h1 className='text-gray-500 md:text-2xl text-[15px] md:w-152'>Не хотите разбираться самостоятельно, наши мастера шопинга с радостью купят все товары за вас.</h1>
                    </div>
                    <div className='my-5'>
                        <Btngreen text={"Быстрая покупка"} />
                    </div>
                </section>


                <section className="bg-gradient-to-r max-w-[1500px] m-auto  from-[#5957A6] to-[#42B1E5] md:py-10 px-5 py-5 rounded-3xl md:px-15 md:gap-0 gap-10 flex md:flex-row-reverse flex-col-reverse items-center">
                    <aside className='flex flex-col gap-5 md:w-[50%]'>
                        <div className='md:w-[600px]'>
                            <h1 className='md:text-2xl text-3xl font-bold text-white font-sans'>Виртуальный тур по нашему складу в реальном времени</h1>
                        </div>
                        <div className='md:w-[500px]'>
                            <p className='text-gray-300'>Вы можете всегда посмотреть на нашу слаженую работу на складе</p>
                        </div>
                        <div>
                            <Btngreen text={"Получить адрес в UK"} />
                        </div>
                    </aside>

                    <aside className='md:w-[40%]'>
                        <img src={img10} alt="" />
                    </aside>
                </section><br /><br />


                <section className=" rounded-2xl px-2 md:p-8 md:w-full max-w-[1300px] mx-auto  my-10">
                    <h2 className="text-[18px] md:text-3xl md:w-130 font-bold mb-6 text-gray-800">120 000 довольных клиентов в России уже сделали свой выбор</h2>
                    <p className='text-gray-500 text-[18px] md:w-152'>За последний год десятки тысяч наших клиентов заказали товары из Англии и оставили 19 633 отзыва</p><br />
                    <div className="grid md:grid-cols-3 grid-cols-1 md:justify-items-center gap-6">
                        <Coments img={img12} />
                        <Coments img={img12} />
                        <Coments img={img12} />
                    </div><br />
                </section>

                <section className=" rounded-2xl px-4 md:p-8 w-full max-w-[1300px] mx-auto  my-10">
                    <h2 className="text-2xl md:text-3xl md:w-130 font-bold mb-6 text-gray-800">Отзывы и цитаты блогеров:</h2>
                    <div className="grid md:grid-cols-2 grid-cols-1 justify-items-center  gap-6">
                        <Product img={img13} />
                        <Product img={img13} />
                        <Product img={img13} />
                        <Product img={img13} />
                    </div><br />
                    <div>
                        <Btngreen text={"Все отзывы"} />
                    </div>
                </section>

                <section className='max-w-[1200px] m-auto'>
                    <h1 className='text-3xl font-bold'>Ваш личный адрес в Великобритании  для покупок</h1><br />
                    <p className='text-[#898989e8]'>С нами вы получаете целых два адреса в UK! У нас есть два склада для приема посылок – в Лондоне и Манчестере. Указывайте в магазине тот из них, отправка на который обойдется дешевле (или покупка будет без налогов). Чаще всего в Лондоне наши клиенты заказывают одежду и обувь, а в Манчестер идут гаджеты и всё остальное. С OkeyPost вы всегда получаете максимальную выгоду!</p><br /><br />
                    <p className='text-[#898989e8]'>При доставке из UK в Россию все ваши товары обязательно страхуются. Прием посылок на наш склад, их обработка, удаление лишних коробок, хранение сроком до 70 дней – у нас полностью бесплатно. Мы также бесплатно проводим объединение посылок из разных магазинов в одну. Это необходимо для снижения стоимости доставки посылок из UK в Россию.</p><br /><br />
                    <p className='text-[#898989e8]'>У нас самая выгодная доставка! От $11.99 за посылку! А если у вас есть какие-то особенные требования, вроде проверки техники или дополнительной пленки для самых хрупких товаров, – операторы нашего склада с радостью выполнят их по спецзапросу.</p><br /><br />
                    <p className='text-[#898989e8]'>Okeypost.com – это надежно, быстро и выгодно. А в наших соцсетях вы всегда найдете информацию о лучших скидках fyukbqcrb магазинов. Не обязательно заходить в Черную пятницу или Prime Day, крутые акции проходят каждый день!</p>
                </section>

                <section className="bg-gradient-to-r max-w-[1500px] m-auto my-10  from-[#5957A6] to-[#42B1E5] md:py-10 px-5 py-5 rounded-3xl md:px-15 md:gap-0 gap-10 flex md:flex-row flex-col-reverse items-center">
                    <aside className='flex flex-col gap-5 md:w-[50%]'>
                        <div className='md:w-[600px]'>
                            <h1 className='md:text-2xl text-3xl font-bold text-white font-sans'>Подпишитеть и будьте в курсе всех скидок и акций магазинов Великобритании!</h1>
                        </div>
                    </aside>

                    <aside className='md:w-[40%] flex md:flex-row md:gap-15 gap-5 items-center'>
                        <input className='border-b-2 border-gray-300 md:w-60 text-white placeholder:text-gray-300 pb-2 px-1.5' placeholder='Введите ваш email' type="email" />
                        <Btngreen text={"Подписаться"} />
                    </aside>
                </section><br /><br />

            </section>
        </main>
    )
}
