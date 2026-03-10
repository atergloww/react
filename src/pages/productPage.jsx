import Header from "../components/header"
import Footer from "../components/footer"
import ProductCard from "../components/productCard"
import ReviewCard from "../components/reviewCard"

const cards_sale = [
  {
    id: 1,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Г/Ц Блинчики с мясом вес, Россия',
    rating: 2,
    sale: -50,
    img: './src/assets/images/pancakes.png'
  },
  {
    id: 2,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Молоко ПРОСТОКВАШИНО паст. питьевое цельное отборное...',
    rating: 3,
    sale: -50,
    img: './src/assets/images/milk.png'
  },
  {
    id: 3,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Колбаса сырокопченая МЯСНАЯ ИСТОРИЯ Сальчион и Тоскан...',
    rating: 5,
    sale: -50,
    img: './src/assets/images/salami.png'
  },
  {
    id: 4,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Сосиски вареные МЯСНАЯ ИСТОРИЯ Молочные и С сыр...',
    rating: 4.5,
    sale: -50,
    img: './src/assets/images/sausages.png'
  }
]

const cards_history = [
  {
    id: 1,
    price: '77,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/ham.png'
  },
  {
    id: 2,
    price: '45,50',
    price_nocard: '',
    name: 'Колбаса сырокопченая МЯСНАЯ ИСТОРИЯ Сальчичон и Тоскан...',
    rating: 5,
    img: './src/assets/images/salami.png'
  },
  {
    id: 3,
    price: '159,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/sausages.png'
  },
  {
    id: 4,
    price: '49,39',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/milk.png'
  }
]

const review = [
    {
        id: 1,
        name: 'Татьяна',
        rating: 5,
        date: '22.02.2020',
        text: 'приятный вкус',
    },
    {
        id: 2,
        name: 'Мария',
        rating: 4,
        date: '22.02.2020',
        text: 'Масло среднее, есть вкуснее',
    },
    {
        id: 3,
        name: 'Алексей',
        rating: 1,
        date: '22.02.2020',
        text: 'Покупали в том числе в этом весе. Масло по вкусу и органолептическим свойствам совершенно не похоже на натуральное. Упаковка выглядит как напечатанная на дешёвом принтере. На наш взгляд продукт является подделкой или контрафактной продукцией. Просим разобраться.',
    },
] 

const Product = () => {

    const ratingCounts = review.reduce((acc, review) => {
        acc[review.rating] = (acc[review.rating] || 0) + 1;
        return acc;
    }, {});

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
                    <p className="text-xs">Молоко, сыр, яйцо</p>
                    <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
                    <p className="text-hard text-xs">Масло ПРОСТОКВАШИНО сливочное в/с 82% фольга без змж, Россия, 180 г</p>
                </div>
                <div className="w-[1208px] flex flex-col gap-[120px]">
                    <div className="flex flex-col gap-4">
                        <p className="font-bold text-2xl">Масло ПРОСТОКВАШИНО сливочное в/с 82% фольга без змж, Россия, 180 г</p>
                        <div className="flex items-center gap-6">
                            <p className="text-xs">арт. 371431</p>
                            <div className="flex gap-2 items-center">
                                <div className="flex gap-1">
                                    <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                    <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                    <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                    <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                    <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                </div>
                                <p className="text-sm underline">3 отзыва</p>
                                <div className="btn gap-3 h-8 w-[132px] px-2">
                                    <img src={"./src/assets/icons/share.svg"} alt="" />
                                    <p className="text-xs text-hardest">Поделиться</p>
                                </div>
                                <div className="btn gap-3 h-8 w-[132px] px-2">
                                    <img src={"./src/assets/icons/heart.svg"} alt="" />
                                    <p className="text-xs text-hardest">В избраное</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-10">
                            <div className="flex gap-4">
                                <div className="flex flex-col gap-4">
                                    <img src="./src/assets/images/butter.png" className="w-[64px] h-[86px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] object-contain"/>
                                    <img src="./src/assets/images/butter.png" className="w-[64px] h-[86px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] object-contain"/>
                                    <img src="./src/assets/images/butter.png" className="w-[64px] h-[86px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] object-contain"/>
                                    <img src="./src/assets/images/butter.png" className="w-[64px] h-[86px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] object-contain"/>
                                    <img src="./src/assets/images/butter.png" className="w-[64px] h-[86px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] object-contain"/>
                                </div>
                                <div className="relative w-[504px] h-[496px]">
                                    <div className="bg-primary rounded-sm absolute top-5 right-5 text-white text-base px-2 py-1">-50%</div>
                                    <img src="./src/assets/images/butter.png" className="w-full h-full bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] object-contain"/>
                                </div>
                            </div>
                            <div className="flex flex-col w-[376px]">
                                <div className="flex justify-between items-end mb-4">
                                    <div className="flex flex-col gap-[6px]">
                                        <p className="text-hardest text-2xl">192,69 ₽</p>
                                        <p className="text-light text-xs">Обычная цена</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-[6px]">
                                        <p className="font-bold text-4xl">108,99 ₽</p>
                                        <div className="flex items-center gap-2">
                                            <p className="text-light text-xs">С картой Северяночки</p>
                                            <img src={"./src/assets/icons/info.svg"} alt="" className="w-6"/>
                                        </div>
                                    </div>
                                </div>
                                <div className="btn h-[60px] bg-primary text-white text-2xl relative mb-4">
                                    <img src={"./src/assets/icons/shopping-cart.svg"} alt="" className="w-8 absolute left-4"/>
                                    В корзину
                                </div>
                                <div className="flex justify-center items-center gap-4 mb-4">
                                    <img src={"./src/assets/icons/smile.svg"} alt="" className="w-6"/>
                                    <p className="text-xs text-secondary">Вы получаете <span className="font-bold">10 бонусов</span></p>
                                </div>
                                <div className="flex justify-center items-center gap-4 mb-6">
                                    <img src={"./src/assets/icons/bell-off.svg"} alt="" className="w-6"/>
                                    <p className="text-xs">Уведомить о снижении цены</p>
                                </div>
                                <div className="h-[26px] bg-lightest flex items-center relative mb-1">
                                    <p className="text-xs absolute left-2">Бренд</p>
                                    <p className="text-xs font-bold absolute left-[209px]">ПРОСТОКВАШИНО</p>
                                </div>
                                <div className="h-[26px] flex items-center relative mb-1">
                                    <p className="text-xs absolute left-2">Страна производителя</p>
                                    <p className="text-xs font-bold absolute left-[209px]">Россия</p>
                                </div>
                                <div className="h-[26px] bg-lightest flex items-center relative">
                                    <p className="text-xs absolute left-2">Упаковка</p>
                                    <p className="text-xs font-bold absolute left-[209px]">180 г</p>
                                </div>
                            </div>
                            <div className="w-[168px] flex flex-col gap-2">
                                <p className="text-hardest text-base">Похожие</p>
                                <div className="h-[104px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] mb-2">
                                    <img src={"./src/assets/images/milk.png"} alt="" className="h-[55%] w-full object-contain"/>
                                    <p className="font-bold text-lg p-[10px]">157,50 ₽</p>
                                </div>
                                <div className="h-[104px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] mb-2">
                                    <img src={"./src/assets/images/milk.png"} alt="" className="h-[55%] w-full object-contain"/>
                                    <p className="font-bold text-lg p-[10px]">331,50 ₽</p>
                                </div>
                                <div className="h-[104px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] mb-2">
                                    <img src={"./src/assets/images/milk.png"} alt="" className="h-[55%] w-full object-contain"/>
                                    <p className="font-bold text-lg p-[10px]">154,50 ₽</p>
                                </div>
                                <div className="h-[104px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)]">
                                    <img src={"./src/assets/images/milk.png"} alt="" className="h-[55%] w-full object-contain"/>
                                    <p className="font-bold text-lg p-[10px]">157,50 ₽</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="w-[1208px] mb-10">
                            <p className="font-bold text-[36px]">С этим товаром покупают</p>
                        </div>
                        <div className="flex gap-10 flex-wrap">
                            {cards_history.map(card => (
                            <ProductCard
                                key={card.id}
                                name={card.name}
                                price={card.price}
                                price_nocard={card.price_nocard}
                                rating={card.rating}
                                sale={card.sale}
                                img={card.img}
                            />
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="w-[1208px] mb-10">
                            <p className="font-bold text-[36px]">Отзывы</p>
                        </div>
                        <div className="flex gap-[144px]">
                            <div className="flex flex-col w-[168px]">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex gap-1">
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                    </div>
                                    <p className="text-lg font-bold">4 из 5</p>
                                </div>
                                <div className="h-8 flex items-center justify-between">
                                    <p className="text-base">5</p>
                                    <div className="flex gap-1">
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                    </div>
                                    <p className="text-base">{ratingCounts[5] || 0}</p>
                                </div>
                                <div className="h-8 flex items-center justify-between">
                                    <p className="text-base">4</p>
                                    <div className="flex gap-1">
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                    </div>
                                    <p className="text-base">{ratingCounts[4] || 0}</p>
                                </div>
                                <div className="h-8 flex items-center justify-between">
                                    <p className="text-base">3</p>
                                    <div className="flex gap-1">
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                        <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                    </div>
                                    <p className="text-base">{ratingCounts[3] || 0}</p>
                                </div>
                                <div className="h-8 flex items-center justify-between">
                                    <p className="text-base">2</p>
                                    <div className="flex gap-1">
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                        <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                        <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                    </div>
                                    <p className="text-base">{ratingCounts[2] || 0}</p>
                                </div>
                                <div className="h-8 flex items-center justify-between">
                                    <p className="text-base">1</p>
                                    <div className="flex gap-1">
                                        <img src="./src/assets/icons/star-filled.svg" className="w-4 h-4" alt="full star"/>
                                        <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                        <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                        <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                        <img src="./src/assets/icons/star-empty.svg" className="w-4 h-4" alt="empty star"/>
                                    </div>
                                    <p className="text-base">{ratingCounts[1] || 0}</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-10">
                                <div className="flex flex-col gap-10">
                                    {review.map(card => (
                                        <ReviewCard
                                            key={card.id}
                                            name={card.name}
                                            rating={card.rating}
                                            date={card.date}
                                            text={card.text}
                                        />
                                    ))}
                                </div>
                                <div className="flex flex-col gap-4">
                                    <div className="flex gap-4 items-center">
                                        <p className="text-lg font-bold">Ваша оценка</p>
                                        <div className="flex gap-1">
                                            <img src="./src/assets/icons/star-empty.svg" className="w-6 h-6" alt="empty star"/>
                                            <img src="./src/assets/icons/star-empty.svg" className="w-6 h-6" alt="empty star"/>
                                            <img src="./src/assets/icons/star-empty.svg" className="w-6 h-6" alt="empty star"/>
                                            <img src="./src/assets/icons/star-empty.svg" className="w-6 h-6" alt="empty star"/>
                                            <img src="./src/assets/icons/star-empty.svg" className="w-6 h-6" alt="empty star"/>
                                        </div>
                                    </div>
                                    <textarea  rows="4" type="text" id="text" placeholder="Отзыв" className="border border-light bg-white rounded-sm w-[690px] px-4 py-2 "/>
                                    <div className="btn bg-primaryMuted text-primary text-base h-10 w-[188px]">Отправить отзыв</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="w-[1208px] flex justify-between items-center mb-10">
                            <p className="font-bold text-[36px]">Акции</p>
                            <div className="flex items-center gap-2">
                            <p className="text-base text-hardest">Все акции</p>
                            <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
                            </div>
                        </div>
                        <div className="flex gap-10 flex-wrap">
                            {cards_sale.map(card => (
                            <ProductCard
                                key={card.id}
                                name={card.name}
                                price={card.price}
                                price_nocard={card.price_nocard}
                                rating={card.rating}
                                sale={card.sale}
                                img={card.img}
                            />
                            ))}
                        </div>
                    </div>
                </div>
                
            </div>
            <Footer />
        </div>
    </>
  )
}

export default Product