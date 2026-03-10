import Header from "../components/header"
import Footer from "../components/footer"
import ProductCard from "../components/productCard";

const order1 = [
  {
    id: 1,
    price: '77,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/ham.png',
    quantity: 1
  },
  {
    id: 2,
    price: '159,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/sausages.png',
    quantity: 2
  },
  {
    id: 3,
    price: '599,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/salchichon.png',
    quantity: 4
  },
  {
    id: 4,
    price: '49,39',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/milk.png',
    quantity: 7
  }
]

const order2 = [
  {
    id: 1,
    price: '77,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/ham.png',
    quantity: 2
  },
  {
    id: 2,
    price: '45,50',
    price_nocard: '',
    name: 'Колбаса сырокопченая МЯСНАЯ ИСТОРИЯ Сальчичон и Тоскан...',
    rating: 5,
    img: './src/assets/images/salami.png',
    quantity: 1
  },
  {
    id: 3,
    price: '159,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/sausages.png',
    quantity: 4
  },
  {
    id: 4,
    price: '49,39',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/milk.png',
    quantity: 6
  }
]

const order3 = [
  {
    id: 1,
    price: '599,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/salchichon.png',
    quantity: 15
  },
  {
    id: 2,
    price: '77,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/ham.png',
    quantity: 33
  },
  {
    id: 3,
    price: '49,39',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/milk.png',
    quantity: 2
  },
  {
    id: 4,
    price: '159,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/sausages.png',
    quantity: 4
  }
]

const order4 = [
  {
    id: 1,
    price: '599,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/salchichon.png',
    quantity: 6
  },
  {
    id: 2,
    price: '77,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/ham.png',
    quantity: 1
  },
  {
    id: 3,
    price: '49,39',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/milk.png',
    quantity: 3
  },
  {
    id: 4,
    price: '159,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/sausages.png',
    quantity: 4
  }
]

const Orders = () => {
  return (
    <>
        <div className="bg-bgPage min-h-screen flex flex-col">
          <Header selection="order"/>
          <div className="flex-1 overflow-auto w-full flex flex-col items-center pt-[29px] pb-[80px]">
            <div className="w-[1208px] flex gap-4 items-center mb-6">
              <p className="text-xs">Главная</p>
              <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
              <p className="text-hard text-xs">Заказы</p>
            </div>
            <p className="w-[1208px] font-bold text-[64px]">Заказы</p>
            <div className="w-[1208px] mt-[60px] flex flex-col gap-[120px]">
                <div className="flex flex-col gap-10 items-center">
                    <div className="w-full flex justify-between">
                        <div className="flex items-center gap-6">
                            <p className="text-2xl font-bold">01.04.2021</p>
                            <p className="text-2xl font-bold">11:00-14:00</p>
                            <div className="px-2 py-1 bg-lightest rounded-sm text-base">В процессе</div>
                        </div>
                        <div className="flex items-center gap-6">
                            <p className="text-2xl">3 006,83 ₽</p>
                            <div className="btn gap-4 bg-secondary text-white h-10 w-[200px]">
                                <img src={"./src/assets/icons/calendar.svg"} alt="" />
                                Когда доставить
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-10 flex-wrap">
                        {order1.map(card => (
                            <ProductCard
                                key={card.id}
                                name={card.name}
                                price={card.price}
                                price_nocard={card.price_nocard}
                                rating={card.rating}
                                sale={card.sale}
                                img={card.img}
                                quantity={card.quantity}
                            />
                        ))}
                    </div>
                    <div className="btn h-10 w-[200px] text-base text-hardest gap-2 bg-lightest">
                        <img src={"./src/assets/icons/eye.svg"} alt="" />
                        Просмотреть заказ
                    </div>
                </div>
                <div className="flex flex-col gap-10 items-center">
                    <div className="w-full flex justify-between">
                        <div className="flex items-center gap-6">
                            <p className="text-2xl font-bold">15.09.2020</p>
                            <p className="text-2xl font-bold">14:00-18:00</p>
                            <div className="px-2 py-1 bg-error text-white rounded-sm text-base">Не доставили</div>
                        </div>
                        <div className="flex items-center gap-6">
                            <p className="text-2xl">1 006,00 ₽</p>
                            <div className="btn gap-4 bg-primary text-white h-10 w-[200px]">Заказать</div>
                        </div>
                    </div>
                    <div className="flex gap-10 flex-wrap">
                        {order2.map(card => (
                            <ProductCard
                                key={card.id}
                                name={card.name}
                                price={card.price}
                                price_nocard={card.price_nocard}
                                rating={card.rating}
                                sale={card.sale}
                                img={card.img}
                                quantity={card.quantity}
                            />
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-10 items-center">
                    <div className="w-full flex justify-between">
                        <div className="flex items-center gap-6">
                            <p className="text-2xl font-bold">15.09.2020</p>
                            <p className="text-2xl font-bold">18:00-20:00</p>
                            <div className="px-2 py-1 bg-error text-white rounded-sm text-base">Возврат</div>
                        </div>
                        <div className="flex items-center gap-6">
                            <p className="text-2xl">1 321,20 ₽</p>
                            <div className="btn gap-4 bg-primary text-white h-10 w-[200px]">Заказать</div>
                        </div>
                    </div>
                    <div className="flex gap-10 flex-wrap">
                        {order3.map(card => (
                            <ProductCard
                                key={card.id}
                                name={card.name}
                                price={card.price}
                                price_nocard={card.price_nocard}
                                rating={card.rating}
                                sale={card.sale}
                                img={card.img}
                                quantity={card.quantity}
                            />
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-10 items-center">
                    <div className="w-full flex justify-between">
                        <div className="flex items-center gap-6">
                            <p className="text-2xl font-bold">15.09.2020</p>
                            <p className="text-2xl font-bold">14:00-18:00</p>
                            <div className="px-2 py-1 bg-secondary text-white rounded-sm text-base">Получен</div>
                        </div>
                        <div className="flex items-center gap-6">
                            <p className="text-2xl">1 321,20 ₽</p>
                            <div className="btn gap-4 bg-primary text-white h-10 w-[200px]">Заказать</div>
                        </div>
                    </div>
                    <div className="flex gap-10 flex-wrap">
                        {order4.map(card => (
                            <ProductCard
                                key={card.id}
                                name={card.name}
                                price={card.price}
                                price_nocard={card.price_nocard}
                                rating={card.rating}
                                sale={card.sale}
                                img={card.img}
                                quantity={card.quantity}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div className="w-[1208px] mt-[60px] flex justify-center">
                <div className="btn h-[60px] w-[193px] bg-lightest text-hardest text-2xl">Показать ещё</div>
            </div>
          </div>
          <Footer />
        </div>
    </>
  )
}

export default Orders