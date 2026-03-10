import Header from "../components/header"
import Footer from "../components/footer"
import ProductCard from "../components/productCard"

const cards = [
  {
    id: 1,
    price: '139,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/cream-cheese.png'
  },
  {
    id: 2,
    price: '69,99',
    price_nocard: '140,50',
    sale: '-50',
    name: 'Молоко ПРОСТОКВАШИНО паст. питьевое цельное отборное ...',
    rating: 2.5,
    img: './src/assets/images/milk.png'
  },
  {
    id: 3,
    price: '79,99',
    price_nocard: '168,50',
    sale: '-50',
    name: 'Молоко сгущенное РОГАЧЕВ Егорка, цельное с сахаром...',
    rating: 2.5,
    img: './src/assets/images/condensed-milk.png'
  },
  {
    id: 4,
    price: '192,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/butter.png',
    href: '/product'
  },
  {
    id: 5,
    price: '29,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/yogurt-pineapple.png'
  },
  {
    id: 6,
    price: '29,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/yogurt-blueberry.png'
  },
]

const Category = () => {
  return (
    <>
      <div className="bg-bgPage min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 overflow-auto w-full flex flex-col items-center pt-[29px] pb-[80px]">
          <div className="w-[1208px] flex gap-4 items-center mb-6">
            <p className="text-xs">Главная</p>
            <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
            <p className="text-xs">Каталог</p>
            <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
            <p className="text-hard text-xs">Молоко, сыр, яйцо</p>
          </div>
          <p className="w-[1208px] font-bold text-5xl">Молоко, сыр, яйцо</p>
          <div className="w-[1208px] h-8 mt-[60px] flex items-center gap-6">
            <div className="btn bg-lightest text-hardest py-2 px-5 text-xs">Товары нашего производства</div>
            <div className="btn bg-lightest text-hardest py-2 px-5 text-xs">Полезное питание</div>
            <div className="btn bg-lightest text-hardest py-2 px-5 text-xs">Без ГМО</div>
          </div>
          <div className="w-[1208px] mt-[60px] flex gap-10">
            <div className="w-[272px] flex flex-col gap-10">
              <div className="p-[10px] bg-lightest text-base font-bold">Фильтр</div>
              <div className="flex flex-col gap-[13px]">
                <div className="flex justify-between items-center">
                  <p className="text-base">Цена</p>
                  <div className="btn h-8 w-[85px] bg-lightest text-xs text-hardest">Очистить</div>
                </div>
                <div className="h-10 flex justify-between items-center">
                  <input className="h-full w-[124px] border border-light rounded-sm px-4 py-2" placeholder="1" type="text" id="price1" />
                  <div className="w-[15px] h-[1px] bg-onSurface rounded-full"></div>
                  <input className="h-full w-[124px] border border-light rounded-sm px-4 py-2" placeholder="100" type="text" id="price2" />
                </div>
                <div className="h-6 flex items-center">
                  <div className="h-1 w-full bg-lightest rounded-full relative">
                    <div className="h-1 w-[70%] bg-secondary absolute top-0 right-1/2 transform translate-x-1/2">
                      <div className="w-6 h-6 rounded-full bg-secondary border border-white absolute bottom-1/2 right-0 transform translate-y-1/2"></div>
                      <div className="w-6 h-6 rounded-full bg-secondary border border-white absolute bottom-1/2 left-0 transform translate-y-1/2"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-[30px] pt-[10px] pb-[10px]">
                <p className="text-base">Молоко</p>
                <p className="text-base">Сливки</p>
                <p className="text-base">Яйцо</p>
              </div>
              <div className="h-6 flex items-center gap-[10px]">
                <div className="h-[24px] w-[46px] bg-secondary rounded-full relative">
                  <div className="h-[20px] w-[20px] bg-white rounded-full absolute right-[2px] bottom-1/2 transform translate-y-1/2 shadow-[0px_1px_1px_0_rgb(0_0_0_/_0.1)] shadow-[0px_2px_6px_0_rgb(0_0_0_/_0.15)]"></div>
                </div>
                <p className="text-base">В наличии</p>
              </div>
              <button className="h-10 btn bg-primary text-white">Применить</button>
            </div>
            <div className="w-[896px] flex flex-col gap-10">
              <div className="h-8 flex gap-6">
                <div className="w-[118px] flex rounded-sm px-2 bg-secondary items-center justify-between">
                  <p className="text-white text-xs ml-2">Фильтр 4</p>
                  <img src={"./src/assets/icons/close-white.svg"} alt="" className="w-6"/>
                </div>
                <div className="w-[184px] flex rounded-sm px-2 bg-secondary items-center justify-between">
                  <p className="text-white text-xs ml-2">Цена от 99 до 2599</p>
                  <img src={"./src/assets/icons/close-white.svg"} alt="" className="w-6"/>
                </div>
                <div className="w-[184px] flex rounded-sm px-2 bg-lightest items-center justify-between">
                  <p className="text-hardest text-xs ml-2">Очистить фильтры</p>
                  <img src={"./src/assets/icons/close.svg"} alt="" className="w-6"/>
                </div>
              </div>
              <div className="flex gap-10 flex-wrap">
                {cards.map(card => (
                  <ProductCard
                    key={card.id}
                    name={card.name}
                    price={card.price}
                    price_nocard={card.price_nocard}
                    rating={card.rating}
                    sale={card.sale}
                    img={card.img}
                    href={card.href}
                  />
                ))}
              </div>
              <div className="w-full flex justify-center">
                <div className="btn w-[157px] h-10 flex rounded-sm px-2 bg-lightest text-hardest">
                  Показать ещё
                </div>
              </div>
              <div className="w-full h-10 flex gap-[48px] justify-center items-center">
                <img src={"./src/assets/icons/double-arrow-right.svg"} alt="" className="w-6 rotate-180"/>
                <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6 rotate-180"/>
                <p className="text-primary">1</p>
                <p>2</p>
                <p>3</p>
                <p>4</p>
                <p>5</p>
                <p>6</p>
                <p>7</p>
                <p>8</p>
                <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
                <img src={"./src/assets/icons/double-arrow-right.svg"} alt="" className="w-6"/>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  )
}

export default Category