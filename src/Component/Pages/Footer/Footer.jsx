import React from 'react'
import logos from '../../../assets/Соцсети.png'
import logo from '../../../assets/Лого.png'


export default function Footer() {
    return (
        <footer className='md:max-w-[1300px] m-auto mt-10 flex flex-col md:px-0 px-5'>
            <section className='border-b-2 pb-10 flex md:flex-row flex-col md:items-start items-center md:text-left text-center justify-center md:gap-25 gap-3 border-gray-300'>
                <aside className='flex flex-col items-center '>
                    <img src={logo} alt="" /><br />
                    <img src={logos} alt="" />
                </aside>
                <aside>
                    <p className='font-bold '>О компании</p>
                    <ul className='text-gray-500'>
                        <li>Услуги</li>
                        <li>Цены</li>
                        <li>Отзывы</li>
                        <li>Контакты</li>
                        <li>Вакансии</li>
                        <li>Соглашение о персональных данных</li>
                        <li>Условия использования</li>
                    </ul>
                </aside>
                <aside>
                    <p className='font-bold '>Полезное</p>
                    <ul className='text-gray-500'>
                        <li>Как работает наш сервис</li>
                        <li>Как покупать с оператором</li>
                        <li>Ответы на частые вопросы</li>
                        <li>Популярные магазины</li>
                        <li>Черный список магазинов</li>
                        <li>Соглашение о персональных данных</li>
                        <li>Актуальные распродажи</li>
                    </ul>
                </aside>
                <aside>
                    <p className='font-bold '>Спецпроекты</p>
                    <ul className='text-gray-500'>
                        <li>50% на первую доставку</li>
                        <li>Скидки для постоянных клиентов</li>
                        <li>Реферальная программа</li>
                        <li>Кэшбек Mr. Rebates и Rakuten</li>
                        <li>Stop Fraud</li>
                    </ul>
                </aside>
            </section>
            <section className='text-center my-3'>
                <p>© 2021 Okeypost . Все права защищены.</p>
            </section>

        </footer>
    )
}
