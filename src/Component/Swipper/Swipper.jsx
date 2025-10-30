import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import Nabors from '../comps/Nabors';
import img1 from '../../assets/Иконка.png';
import img2 from '../../assets/Иконка (1).png';
import img3 from '../../assets/Иконка (2).png';
import img4 from '../../assets/Иконка (3).png';
import img5 from '../../assets/Иконка (4).png';
import img6 from '../../assets/Иконка (5).png';

export default function Swipper() {
    return (
        <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
            <SwiperSlide className='mt-10 grid grid-cols-2 md:grid-cols-6 gap-5 justify-center items-center'>
                <Nabors img={img1} text={"Одежда"} />
                <Nabors img={img2} text={"Электроника"} />
                <Nabors img={img3} text={"Аксессуары"} />
                <Nabors img={img4} text={"детей"} />
                <Nabors img={img5} text={"спорта"} />
                <Nabors img={img6} text={"Косметика"} />
            </SwiperSlide>

            <SwiperSlide className='mt-10 grid grid-cols-2 md:grid-cols-6 gap-5 justify-center items-center'>
                <Nabors img={img1} text={"Одежда"} />
                <Nabors img={img2} text={"Электроника"} />
                <Nabors img={img3} text={"Аксессуары"} />
                <Nabors img={img4} text={"детей"} />
                <Nabors img={img5} text={"спорта"} />
                <Nabors img={img6} text={"Косметика"} />
            </SwiperSlide>
            <SwiperSlide className='mt-10 grid grid-cols-2 md:grid-cols-6 gap-5 justify-center items-center'>
                <Nabors img={img1} text={"Одежда"} />
                <Nabors img={img2} text={"Электроника"} />
                <Nabors img={img3} text={"Аксессуары"} />
                <Nabors img={img4} text={"детей"} />
                <Nabors img={img5} text={"спорта"} />
                <Nabors img={img6} text={"Косметика"} />
            </SwiperSlide>
            <SwiperSlide className='mt-10 grid grid-cols-2 md:grid-cols-6 gap-5 justify-center items-center'>
                <Nabors img={img1} text={"Одежда"} />
                <Nabors img={img2} text={"Электроника"} />
                <Nabors img={img3} text={"Аксессуары"} />
                <Nabors img={img4} text={"детей"} />
                <Nabors img={img5} text={"спорта"} />
                <Nabors img={img6} text={"Косметика"} />
            </SwiperSlide>
            <SwiperSlide className='mt-10 grid grid-cols-2 md:grid-cols-6 gap-5 justify-center items-center'>
                <Nabors img={img1} text={"Одежда"} />
                <Nabors img={img2} text={"Электроника"} />
                <Nabors img={img3} text={"Аксессуары"} />
                <Nabors img={img4} text={"детей"} />
                <Nabors img={img5} text={"спорта"} />
                <Nabors img={img6} text={"Косметика"} />
            </SwiperSlide>
        </Swiper>
    );
}
