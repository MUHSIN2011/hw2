import React, { useRef } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import imgrussia from '../../assets/фон.png'
import imgAmerica from '../../assets/фон (1).png'
import img2 from '../../assets/Куртка.png'
import img3 from '../../assets/Футболка.png'
import img5 from '../../assets/Джинсы.png'
import img4 from '../../assets/Vector 6.png'
import img6 from '../../assets/Vector 5.png'

import './style1.css';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function Swipper1() {
    const progressCircle = useRef(null);
    const progressContent = useRef(null);
    const onAutoplayTimeLeft = (s, time, progress) => {
        progressCircle.current.style.setProperty('--progress', 1 - progress);
        progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
    };
    return (
        <>  
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                onAutoplayTimeLeft={onAutoplayTimeLeft}
                className="mySwiper"
            >
                <SwiperSlide>
                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4'>
                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Columbia Barlow Pass 550 Turbodown Jacket</h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgrussia} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>

                        <aside className='w-full md:w-auto flex justify-center'>
                            <img src={img2} alt="" className="max-w-full h-auto" />
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Доставка одежды из Великобритании от <span className='text-green-500'>£7.79</span></h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgAmerica} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold text-green-500'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>
                    </section>

                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4 mt-4'>
                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img3} alt="" className="w-auto h-auto" />
                                <img src={img4} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>

                        <aside className='text-center w-full md:w-auto'>
                            <p>Срок доставки примерно 10 дней</p>
                            <h1 className='text-xl md:text-2xl font-bold'>Вы экономите до <span className='text-green-500'>$119.56</span></h1>
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img6} alt="" className="w-auto h-auto" />
                                <img src={img5} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>
                    </section>
                </SwiperSlide>
                <SwiperSlide>
                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4'>
                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Columbia Barlow Pass 550 Turbodown Jacket</h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgrussia} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>

                        <aside className='w-full md:w-auto flex justify-center'>
                            <img src={img2} alt="" className="max-w-full h-auto" />
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Доставка одежды из Великобритании от <span className='text-green-500'>£7.79</span></h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgAmerica} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold text-green-500'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>
                    </section>

                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4 mt-4'>
                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img3} alt="" className="w-auto h-auto" />
                                <img src={img4} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>

                        <aside className='text-center w-full md:w-auto'>
                            <p>Срок доставки примерно 10 дней</p>
                            <h1 className='text-xl md:text-2xl font-bold'>Вы экономите до <span className='text-green-500'>$119.56</span></h1>
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img6} alt="" className="w-auto h-auto" />
                                <img src={img5} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>
                    </section>
                </SwiperSlide>
                <SwiperSlide>
                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4'>
                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Columbia Barlow Pass 550 Turbodown Jacket</h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgrussia} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>

                        <aside className='w-full md:w-auto flex justify-center'>
                            <img src={img2} alt="" className="max-w-full h-auto" />
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Доставка одежды из Великобритании от <span className='text-green-500'>£7.79</span></h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgAmerica} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold text-green-500'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>
                    </section>

                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4 mt-4'>
                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img3} alt="" className="w-auto h-auto" />
                                <img src={img4} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>

                        <aside className='text-center w-full md:w-auto'>
                            <p>Срок доставки примерно 10 дней</p>
                            <h1 className='text-xl md:text-2xl font-bold'>Вы экономите до <span className='text-green-500'>$119.56</span></h1>
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img6} alt="" className="w-auto h-auto" />
                                <img src={img5} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>
                    </section>
                </SwiperSlide>
                <SwiperSlide>
                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4'>
                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Columbia Barlow Pass 550 Turbodown Jacket</h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgrussia} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>

                        <aside className='w-full md:w-auto flex justify-center'>
                            <img src={img2} alt="" className="max-w-full h-auto" />
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Доставка одежды из Великобритании от <span className='text-green-500'>£7.79</span></h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgAmerica} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold text-green-500'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>
                    </section>

                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4 mt-4'>
                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img3} alt="" className="w-auto h-auto" />
                                <img src={img4} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>

                        <aside className='text-center w-full md:w-auto'>
                            <p>Срок доставки примерно 10 дней</p>
                            <h1 className='text-xl md:text-2xl font-bold'>Вы экономите до <span className='text-green-500'>$119.56</span></h1>
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img6} alt="" className="w-auto h-auto" />
                                <img src={img5} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>
                    </section>
                </SwiperSlide>
                <SwiperSlide>
                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4'>
                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Columbia Barlow Pass 550 Turbodown Jacket</h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgrussia} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>

                        <aside className='w-full md:w-auto flex justify-center'>
                            <img src={img2} alt="" className="max-w-full h-auto" />
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Доставка одежды из Великобритании от <span className='text-green-500'>£7.79</span></h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgAmerica} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold text-green-500'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>
                    </section>

                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4 mt-4'>
                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img3} alt="" className="w-auto h-auto" />
                                <img src={img4} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>

                        <aside className='text-center w-full md:w-auto'>
                            <p>Срок доставки примерно 10 дней</p>
                            <h1 className='text-xl md:text-2xl font-bold'>Вы экономите до <span className='text-green-500'>$119.56</span></h1>
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img6} alt="" className="w-auto h-auto" />
                                <img src={img5} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>
                    </section>
                </SwiperSlide>
                <SwiperSlide>
                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4'>
                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Columbia Barlow Pass 550 Turbodown Jacket</h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgrussia} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>

                        <aside className='w-full md:w-auto flex justify-center'>
                            <img src={img2} alt="" className="max-w-full h-auto" />
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Доставка одежды из Великобритании от <span className='text-green-500'>£7.79</span></h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgAmerica} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold text-green-500'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>
                    </section>

                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4 mt-4'>
                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img3} alt="" className="w-auto h-auto" />
                                <img src={img4} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>

                        <aside className='text-center w-full md:w-auto'>
                            <p>Срок доставки примерно 10 дней</p>
                            <h1 className='text-xl md:text-2xl font-bold'>Вы экономите до <span className='text-green-500'>$119.56</span></h1>
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img6} alt="" className="w-auto h-auto" />
                                <img src={img5} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>
                    </section>
                </SwiperSlide>
                <SwiperSlide>
                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4'>
                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Columbia Barlow Pass 550 Turbodown Jacket</h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgrussia} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>

                        <aside className='w-full md:w-auto flex justify-center'>
                            <img src={img2} alt="" className="max-w-full h-auto" />
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Доставка одежды из Великобритании от <span className='text-green-500'>£7.79</span></h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgAmerica} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold text-green-500'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>
                    </section>

                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4 mt-4'>
                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img3} alt="" className="w-auto h-auto" />
                                <img src={img4} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>

                        <aside className='text-center w-full md:w-auto'>
                            <p>Срок доставки примерно 10 дней</p>
                            <h1 className='text-xl md:text-2xl font-bold'>Вы экономите до <span className='text-green-500'>$119.56</span></h1>
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img6} alt="" className="w-auto h-auto" />
                                <img src={img5} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>
                    </section>
                </SwiperSlide>
                <SwiperSlide>
                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4'>
                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Columbia Barlow Pass 550 Turbodown Jacket</h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgrussia} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>

                        <aside className='w-full md:w-auto flex justify-center'>
                            <img src={img2} alt="" className="max-w-full h-auto" />
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Доставка одежды из Великобритании от <span className='text-green-500'>£7.79</span></h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgAmerica} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold text-green-500'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>
                    </section>

                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4 mt-4'>
                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img3} alt="" className="w-auto h-auto" />
                                <img src={img4} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>

                        <aside className='text-center w-full md:w-auto'>
                            <p>Срок доставки примерно 10 дней</p>
                            <h1 className='text-xl md:text-2xl font-bold'>Вы экономите до <span className='text-green-500'>$119.56</span></h1>
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img6} alt="" className="w-auto h-auto" />
                                <img src={img5} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>
                    </section>
                </SwiperSlide>
                <SwiperSlide>
                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4'>
                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Columbia Barlow Pass 550 Turbodown Jacket</h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgrussia} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>

                        <aside className='w-full md:w-auto flex justify-center'>
                            <img src={img2} alt="" className="max-w-full h-auto" />
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <h1 className='text-[20px] max-w-[300px] font-black mb-4'>Доставка одежды из Великобритании от <span className='text-green-500'>£7.79</span></h1>
                            <div className='flex items-center gap-3 px-3 py-2 bg-[#f2f6fc] rounded-2xl w-full md:w-[220px]'>
                                <img src={imgAmerica} alt="" className="w-10 h-10 object-contain" />
                                <div>
                                    <p>Цена в России</p>
                                    <h1 className='font-bold text-green-500'>7891,46₽</h1>
                                </div>
                            </div>
                        </aside>
                    </section>

                    <section className='flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10 p-4 mt-4'>
                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img3} alt="" className="w-auto h-auto" />
                                <img src={img4} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>

                        <aside className='text-center w-full md:w-auto'>
                            <p>Срок доставки примерно 10 дней</p>
                            <h1 className='text-xl md:text-2xl font-bold'>Вы экономите до <span className='text-green-500'>$119.56</span></h1>
                        </aside>

                        <aside className='w-full md:w-auto'>
                            <div className='flex items-center justify-center gap-3'>
                                <img src={img6} alt="" className="w-auto h-auto" />
                                <img src={img5} alt="" className="w-auto h-auto" />
                            </div>
                        </aside>
                    </section>
                </SwiperSlide>
                <div className="autoplay-progress" slot="container-end">
                    <svg viewBox="0 0 48 48" ref={progressCircle}>
                        <circle cx="24" cy="24" r="20"></circle>
                    </svg>
                    <span ref={progressContent}></span>
                </div>
            </Swiper>
        </>
    );
}
