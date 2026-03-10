import Header from "../components/header"
import Footer from "../components/footer"
import ProductShoppingCart from "../components/productShoppingCart"

const cards = [
  {
    id: 1,
    inStock: true,
    price: 44.50,
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    img: './src/assets/images/cream-cheese.png',
    quantity: 2
  },
  {
    id: 2,
    inStock: true,
    price: 44.50,
    price_nocard: 50.50,
    sale: '-10',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    img: './src/assets/images/cream-cheese.png',
    quantity: 2
  },
  {
    id: 3,
    inStock: true,
    price: 44.50,
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    img: './src/assets/images/cream-cheese.png',
    quantity: 2
  },
  {
    id: 4,
    inStock: false,
    price: 44.50,
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    img: './src/assets/images/cream-cheese.png',
  }
]

const ShoppingCart = () => {
  const isError = true;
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
              <p className="font-bold text-[64px]">Корзина</p>
              <div className="bg-primary text-white text-base rounded-sm px-2 py-1 absolute top-0 left-[290px]">3</div>
            </div>
            <div className="w-[1208px] flex flex-col">
                <div className="flex gap-10 h-8">
                    <div className="w-[130px] btn gap-2">
                        <div className="btn w-6 h-6 bg-secondary border border-lightest">
                          <div className="h-[1px] w-[10px] bg-white rounded-full"></div>
                        </div>
                        <p className="text-xs text-hardest">Выделить всё</p>
                    </div>
                    <div className="w-[134px] btn text-xs text-primary">Удалить выбранные</div>
                </div>
                <div className="flex justify-between mt-6">
                    <div className="flex flex-col gap-6">
                      {cards.map(card => (
                        <ProductShoppingCart
                          key={card.id}
                          name={card.name}
                          price={card.price}
                          price_nocard={card.price_nocard}
                          sale={card.sale}
                          img={card.img}
                          quantity={card.quantity}
                          inStock={card.inStock}
                        />
                      ))}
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
                          <p className="text-base">258,10  ₽</p>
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
                          <p className="text-2xl font-bold">250,09 ₽</p>
                        </div>
                        <div className="flex justify-center items-center gap-4 mt-2">
                          <img src={"./src/assets/icons/smile.svg"} alt="" className="w-6"/>
                          <p className="text-xs text-secondary">Вы получяете <span className="font-bold">100 бонусов</span></p>
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-4">
                        {isError && (
                          <div className="text-xs text-white bg-error rounded-sm px-2 py-1">Минимальная сумма заказа 1000р</div>
                        )}
                        <a href="/delivery" className={`btn text-2xl h-[60px] w-full ${isError ? 'bg-primaryMuted text-primary' : 'bg-primary text-white'}`}>Оформить заказ</a>
                      </div>
                    </div>
                </div>
            </div>
            
        </div>
        <Footer />
      </div>
    </>
  )
}

export default ShoppingCart
