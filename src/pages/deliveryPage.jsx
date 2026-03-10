import Header from "../components/header"
import Footer from "../components/footer"

const Delivery = () => {
  return (
    <>
      <div className="bg-bgPage min-h-screen flex flex-col">
        <Header selection="sh_cart"/>
        <div className="flex-1 overflow-auto w-full flex flex-col items-center pt-[29px] pb-[80px]">
            <div className="w-[1208px] flex gap-4 items-center mb-6">
                <p className="text-xs">Главная</p>
                <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
                <p className="text-hard text-xs">Корзина</p>
            </div>
            <div className="w-[1208px] relative mb-[60px]">
              <p className="font-bold text-[64px]">Доставка</p>
              <div className="bg-primary text-white text-base rounded-sm px-2 py-1 absolute top-0 left-[330px]">3</div>
            </div>
            
            <div className="w-[1208px] flex justify-between mt-6">
                <div className="flex flex-col gap-10 w-[896px]">
                    <div>
                        <p className="font-bold text-4xl mb-6">Куда</p>
                        <div className="flex justify-between">
                            <div>
                                <p className="text-hard text-base">Населенный пункт</p>
                                <div className="w-[245px] h-10 bg-white rounded-sm px-4 py-2 flex justify-between items-center">
                                    <p className="text-base">Усть-Ижма</p>
                                    <img src={"./src/assets/icons/arrow-down.svg"} alt=""/>
                                </div>
                            </div>
                            <div>
                                <p className="text-hard text-base">Улица</p>
                                <input type="text" className="w-[243px] h-10 bg-white border border-light rounded-sm px-4 py-2" />
                            </div>
                            <div>
                                <p className="text-hard text-base">Дом</p>
                                <input type="text" className="w-[53px] h-10 bg-white border border-light rounded-sm px-4 py-2" />
                            </div>
                            <div>
                                <p className="text-hard text-base">Квартира</p>
                                <input type="text" className="w-[74px] h-10 bg-white border border-light rounded-sm px-4 py-2" />
                            </div>
                            <div>
                                <p className="text-hard text-base">Дополнительно</p>
                                <input type="text" className="w-[125px] h-10 bg-white border border-light rounded-sm px-4 py-2" />
                            </div>
                        </div>
                    </div>
                    <div>
                        <p className="font-bold text-4xl mb-6">Когда</p>
                        <div className="flex justify-between">
                            <div>
                                <p className="text-hard text-base">Дата</p>
                                <div className="w-[155px] h-10 bg-white rounded-sm px-4 py-2 flex justify-between items-center">
                                    <p className="text-base">20.02.2021</p>
                                    <img src={"./src/assets/icons/arrow-down.svg"} alt=""/>
                                </div>
                            </div>
                            <div>
                                <p className="text-hard text-base">Время</p>
                                <div className="flex gap-2">
                                    <button className="w-[169px] h-10 bg-lightest rounded-sm px-4 py-2 flex justify-center items-center">
                                        <p className="text-base text-hardest">8:00 - 14:00</p>
                                    </button>
                                    <button className="w-[169px] h-10 bg-secondary rounded-sm px-4 py-2 flex justify-center items-center">
                                        <p className="text-base text-white">14:00 - 18:00</p>
                                    </button>
                                    <div class="group relative inline-block">
                                        <div class="invisible absolute top-[-140%] left-[-40%] flex flex-col group-focus-within:visible group-active:visible">
                                            <div className="shadow-[0px_8px_16px_0_rgb(0_0_0_/_0.15)] h-10 w-[304px] bg-[#F4F6FB] rounded-[5px] flex items-center justify-center gap-4">
                                                <img src={"./src/assets/icons/clock.svg"} alt=""/>
                                                <p className="text-sm text-black">На это время доставить не можем</p>
                                            </div>
                                            <div class="m-auto -mb-[1px] inline-block overflow-hidden">
                                                <div class="h-2 w-3 origin-top-left -rotate-45 transform bg-[#F4F6FB]"></div>
                                            </div>
                                        </div>

                                        <button className="w-[169px] h-10 bg-white rounded-sm px-4 py-2 flex justify-center items-center">
                                            <p className="text-base text-light">18:00 - 20:00</p>
                                        </button>
                                    </div>
                                    <div class="group relative inline-block">
                                        <div class="invisible absolute top-[-140%] left-[-40%] flex flex-col group-focus-within:visible group-active:visible">
                                            <div className="shadow-[0px_8px_16px_0_rgb(0_0_0_/_0.15)] h-10 w-[304px] bg-[#F4F6FB] rounded-[5px] flex items-center justify-center gap-4">
                                                <img src={"./src/assets/icons/clock.svg"} alt=""/>
                                                <p className="text-sm text-black">На это время доставить не можем</p>
                                            </div>
                                            <div class="m-auto -mb-[1px] inline-block overflow-hidden">
                                                <div class="h-2 w-3 origin-top-left -rotate-45 transform bg-[#F4F6FB]"></div>
                                            </div>
                                        </div>

                                        <button className="w-[169px] h-10 bg-white rounded-sm px-4 py-2 flex justify-center items-center">
                                            <p className="text-base text-light">20:00 - 22:00</p>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <p className="font-bold text-4xl mb-6">Вход</p>
                        <div className="flex gap-10">
                            <input type="text" placeholder="+79128886677" className="w-[168px] h-10 bg-white border border-light rounded-sm px-4 py-2" />
                            <div className="btn w-[168px] h-10 bg-primary text-white text-xs">Получить код</div>
                            <div className="btn w-[168px] h-10 text-secondary text-xs">Войти по почте</div>
                        </div>
                    </div>
                </div>
                <div className="w-[272px] flex flex-col gap-6">
                    <div>
                        <div className="h-6 flex items-center gap-[10px]">
                        <div className="h-[24px] w-[46px] bg-secondary rounded-full relative">
                            <div className="h-[20px] w-[20px] bg-white rounded-full absolute right-[2px] bottom-1/2 transform translate-y-1/2 shadow-[0px_1px_1px_0_rgb(0_0_0_/_0.1)] shadow-[0px_2px_6px_0_rgb(0_0_0_/_0.15)]"></div>
                        </div>
                        <p className="text-base">Списать 200 ₽</p>
                        </div>
                        <p className="text-base text-hard mt-5">На карте накоплено 200 ₽ </p>
                    </div>
                    <div className="h-[2px] bg-lightest"></div>
                    <div>
                        <div className="flex items-center justify-between">
                        <p className="text-hard text-base">3 товара</p>
                        <p className="text-base">1059,10  ₽</p>
                        </div>
                        <div className="flex items-center justify-between mt-[10px]">
                        <p className="text-hard text-base">Скидка</p>
                        <p className="text-base font-bold text-primary">-8,01  ₽</p>
                        </div>
                    </div>
                    <div className="h-[2px] bg-lightest"></div>
                    <div>
                        <div className="flex items-center justify-between">
                        <p className="text-hard text-base">Итог</p>
                        <p className="text-2xl font-bold">1051,09 ₽</p>
                        </div>
                        <div className="flex justify-center items-center gap-4 mt-2">
                        <img src={"./src/assets/icons/smile.svg"} alt="" className="w-6"/>
                        <p className="text-xs text-secondary">Вы получяете <span className="font-bold">100 бонусов</span></p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-4">
                        <div className='btn text-2xl h-[60px] w-full bg-primary text-white'>Оплатить на сайте</div>
                        <div className='btn text-base h-10 w-full bg-secondary text-white'>Оплатить при получении</div>
                    </div>
                </div>
            </div>
        </div>
        <Footer />
      </div>
    </>
  )
}

export default Delivery
