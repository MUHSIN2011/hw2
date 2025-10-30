import React from "react";
import logo from '../../assets/Vector 12.png'


export default function Tabl({ txt, img }) {
  return (
    <div className="flex items-center md:flex-row md:text-[18px] text-[10px]  justify-between px-3 py-5 gap-5 shadow-sm rounded-2xl">
      <div className="flex gap-3 items-center">
        <img className="md:w-auto w-10" src={img} alt="" />
        <h1 className="md:text-[18px] text-[15px] font-bold">{txt}</h1>
      </div>

      <aside className="flex items-center flex-row  md:gap-20">
        <div className="border-l md:pl-5 px-2">
          <p>Сроки:</p>
          <h1 className="font-bold ">10-14 дней</h1>
        </div>
        <div className="border-x md:px-5 px-2">
          <p>Стоимость доставки:</p>
          <h1 className="font-bold">от £27.00</h1>
        </div>
        <div className="border-r md:pr-10 px-2">
          <p>Итого:</p>
          <h1 className="font-bold">£41.99</h1>
        </div>
        <div className="md:px-0 px-2">
          <img src={logo} alt="" />
        </div>
      </aside>
    </div >
  );
}
