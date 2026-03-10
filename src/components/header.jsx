import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Auth from "./auth";

const Header = ({ selection }) => {
  const [isOpen, setIsOpen] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Управление прокруткой body
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Очистка при размонтировании компонента
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]); // Срабатывает при изменении isModalOpen

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

 
  return (
    <>
      <Auth isOpen={isModalOpen} onClose={closeModal} />
      <div className="relative" onMouseLeave={() => setIsOpen(false)}>
        <div className="bg-white w-full h-[72px] flex items-center justify-center gap-10 shadow-[2px_4px_4px_0_rgb(0_0_0_/_0.1)]">
          <a href="/" className="flex items-center gap-[14px]">
            <img className="h-8" src="/logo.svg" alt="" />
            <div className="font-bold text-[15px] uppercase text-onSurface">северяночка</div>
          </a>
          <div className="flex gap-4">
              <a href="/catalog" className="btn p-2 w-[140px] bg-secondary gap-5 text-white" onMouseEnter={() => setIsOpen(true)}>
                <img src={"./src/assets/icons/burger-menu.svg"} alt="burger" />
                <p className="text-base">Каталог</p>
              </a>
              <div className="btn p-2 w-[375px] border border-secondary justify-between">
                <input id="search" className="w-full pl-2" type="text" placeholder="Найти товар" />
                <a href="/search" className="w-6 h-6 ml-2"><img src={"./src/assets/icons/search.svg"} alt="search" /></a>
              </div>
          </div>
          <div className="flex gap-6 items-center">
            <a href='/favorites' className="flex flex-col justify-center items-center gap-2">
              {selection === 'favorites' ? (
                <img src={"./src/assets/icons/heart-pr.svg"} />
              ) : (
                <img src={"./src/assets/icons/heart.svg"} />
              )}
              <p className={`text-xs ${selection === 'favorites' ? 'text-primary' : ''}`}>Избранное</p>
            </a>
            <a href='/orders' className="flex flex-col justify-center items-center gap-2">
              {selection === 'order' ? (
                <img src={"./src/assets/icons/order-pr.svg"} />
              ) : (
                <img src={"./src/assets/icons/order.svg"} />
              )}
              <p className={`text-xs ${selection === 'order' ? 'text-primary' : ''}`}>Заказы</p>
            </a>
            <a href='/shoppingcart' className="flex flex-col justify-center items-center gap-2">
              {selection === 'sh_cart' ? (
                <img src={"./src/assets/icons/cart-pr.svg"} />
              ) : (
                <img src={"./src/assets/icons/cart.svg"} />
              )}
              <p className={`text-xs ${selection === 'sh_cart' ? 'text-primary' : ''}`}>Корзина</p>
            </a>
            <div className="w-[217px] flex justify-center items-center gap-[10px]">
              <img src={"./src/assets/images/"} alt="" className="w-10 h-10 rounded-full object-cover" />
              <p className="w-[85px] text-base">Алексей</p>
              <button className="btn w-10 h-10" onClick={openModal}>
                <img src={"./src/assets/icons/arrow-down.svg"} />
              </button>
            </div>
          </div>
        </div>
        {isOpen && (
          <div className="z-10 absolute top-[72px] bg-white w-full h-[248px] shadow-[0px_8px_16px_0_rgb(0_0_0_/_0.15)] flex items-center justify-center">
            <div className="flex gap-10 text-base font-bold">
              <div className="w-[272px] flex flex-col gap-6">
                <a href='/category' className="hover:text-primary">Молоко, сыр, яйцо</a>
                <a href='#' className="hover:text-primary">Хлеб</a>
                <a href='#' className="hover:text-primary">Фрукты и овощи</a>
                <a href='#' className="hover:text-primary">Замороженные продукты</a>
              </div>
              <div className="w-[272px] flex flex-col gap-6">
                <a href='#' className="hover:text-primary">Напитки</a>
                <a href='#' className="hover:text-primary">Кондитерские изделия</a>
                <a href='#' className="hover:text-primary">Чай, кофе</a>
              </div>
              <div className="w-[272px] flex flex-col gap-6">
                <a href='#' className="hover:text-primary">Бакалея</a>
                <a href='#' className="hover:text-primary">Здоровое питание</a>
                <a href='#' className="hover:text-primary">Зоотовары</a>
              </div>
              <div className="w-[272px] flex flex-col gap-6">
                <a href='#' className="hover:text-primary">Непродовольственные товары</a>
                <a href='#' className="hover:text-primary">Детское питание</a>
                <a href='#' className="hover:text-primary">Мясо, птица, колбаса</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

Header.propTypes = {
  selection: PropTypes.oneOf(['order', 'favorites', 'sh_cart'])
};

export default Header