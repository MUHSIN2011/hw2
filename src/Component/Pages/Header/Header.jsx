import React from 'react'
import logo from '../../../assets/Лого.png'
import userlogo from '../../../assets/User.png'
import Btngreen from '../../comps/Btngreen'
import { Link } from 'react-router-dom'

export default function Header() {
    return (
        <header className='md:max-w-[1300px] m-auto md:px-0 px-5'>
            <nav className='flex items-center justify-between mt-5 gap-5'>
                <aside className='flex items-center gap-15'>
                    <div>
                        <img className='md:w-auto w-35' src={logo} alt="" />
                    </div>
                    <div className='md:flex hidden'>
                        <ul className='flex items-center gap-6 text-[17px] font-light'>
                            <Link to={'/about'}>
                                <li>Как покупать</li>
                            </Link>
                            <li>Распродажи</li>
                            <li>Цены</li>
                            <li>Помощь</li>
                            <li>Бонусы</li>
                            <li>Блог</li>
                            <li>Магазины</li>
                        </ul>
                    </div>
                </aside>

                <aside className='flex items-center gap-10'>
                    <div className='flex items-center gap-3'>
                        <img src={userlogo} alt="" />
                        <p className='font-bold'>Вход</p>
                    </div>
                    <div className='md:flex hidden'>
                        <Link to={'/'}>
                            <Btngreen text={"Связаться с нами"} />
                        </Link>
                    </div>
                </aside>
            </nav>
        </header>
    )
}
