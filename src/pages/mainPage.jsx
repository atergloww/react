import Header from "../components/header"
import Footer from "../components/footer"
import ProductCard from "../components/productCard"
import ArticleCard from "../components/articleCard"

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

const cards_new = [
  {
    id: 1,
    price: '599,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/salchichon.png'
  },
  {
    id: 2,
    price: '44,50',
    price_nocard: '',
    name: 'Колбаса сырокопченая МЯСНАЯ ИСТОРИЯ Сальчион и Тоскан...',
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
  },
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
    price: '159,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/sausages.png'
  },
  {
    id: 3,
    price: '599,99',
    price_nocard: '',
    name: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    rating: 2,
    img: './src/assets/images/salchichon.png'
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

const articles = [
  {
    id: 1,
    date: '05.03.2021',
    title: 'Режим использования масок и перчаток на территории магазинов',
    description: 'Подробная информация о режимах использования масок и перчаток на территории магазинов "ЛЕНТА". Информация обновляется каждый будний день.',
    img: './src/assets/images/article1.png'
  },
  {
    id: 2,
    date: '05.03.2021',
    title: 'Весеннее настроение для каждой',
    description: '8 Марта – это не просто Международный женский день, это ещё день тюльпанов, приятных сюрпризов и праздничных тёплых пожеланий.',
    img: './src/assets/images/article2.png'
  },
  {
    id: 3,
    date: '22.02.2020',
    title: 'ЗОЖ или ФАСТФУД. А вы на чьей стороне? Голосуем!',
    description: 'Голосуйте за любимые категории, выбирайте категорию-победителя в мобильном приложении и получайте кешбэк 10% баллами в апреле!',
    img: './src/assets/images/article3.png'
  },
]


const Main = () => {
  return (
    <>
      <Header />
      <div className="w-full h-[200px] flex justify-center items-center gap-9 bg-[url('./src/assets/images/main-background.svg')] bg-no-repeat bg-cover">
        <img src={"./src/assets/images/header-main-products.png"} alt="" className="h-full"/>
        <p className="font-bold text-[48px]">Доставка бесплатно от 1000 ₽</p>
      </div>
      <div className="bg-bgPage h-full flex flex-col gap-[120px] items-center py-[80px]">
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
        <div>
          <div className="w-[1208px] flex justify-between items-center mb-10">
            <p className="font-bold text-[36px]">Новинки</p>
            <div className="flex items-center gap-2">
              <p className="text-base text-hardest">Все новинки</p>
              <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
            </div>
          </div>
          <div className="flex gap-10 flex-wrap">
            {cards_new.map(card => (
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
          <div className="w-[1208px] flex justify-between items-center mb-10">
            <p className="font-bold text-[36px]">Покупали раньше</p>
            <div className="flex items-center gap-2">
              <p className="text-base text-hardest">Все покупки</p>
              <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
            </div>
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
            <p className="font-bold text-[36px]">Специальные предложения</p>
          </div>
          <div className="flex gap-10 flex-wrap">
            <div className="w-[584px] h-[200px] relative rounded-sm hover:shadow-[0px_8px_16px_0_rgb(202_147_96/_0.5)] hover:cursor-pointer">
              <img src={"./src/assets/images/banner1-bg.png"} alt="" className="object-cover"/>
              <div className="absolute top-[30px] w-[260px] left-10">
                <p className="font-bold text-[24px] mb-[6px]">Оформите карту «Северяночка»</p>
                <p className="text-base">И получайте бонусы при покупке в магазинах и на сайте</p>
              </div>
            </div>
            <div className="w-[584px] h-[200px] relative rounded-sm hover:shadow-[0px_8px_16px_0_rgb(202_147_96/_0.5)] hover:cursor-pointer">
              <img src={"./src/assets/images/banner2-bg.png"} alt="" className="object-cover"/>
              <div className="absolute top-[30px] w-[260px] left-10">
                <p className="font-bold text-[24px] mb-[6px]">Покупайте акционные товары</p>
                <p className="text-base">И получайте вдвое больше бонусов</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="w-[1208px] mb-10">
            <p className="font-bold text-[36px]">Наши магазины</p>
          </div>
          <div className="flex gap-6 mb-6">
            <div className="bg-secondary text-white py-2 px-4 rounded-sm hover:cursor-pointer">
              <p className="text-xs">п.Щельяюр</p>
            </div>
            <div className="bg-lightest py-2 px-4 rounded-sm hover:cursor-pointer">
              <p className="text-xs">д.Вертеп</p>
            </div>
            <div className="bg-lightest py-2 px-4 rounded-sm hover:cursor-pointer">
              <p className="text-xs">с.Краснобор</p>
            </div>
            <div className="bg-lightest py-2 px-4 rounded-sm hover:cursor-pointer">
              <p className="text-xs">д.Диюр</p>
            </div>
          </div>
          <img src={"./src/assets/images/map.png"} alt="" className="w-[1208px] h-[354px] object-cover"/>
        </div>
        <div>
          <div className="w-[1208px] flex justify-between items-center mb-10">
            <p className="font-bold text-[36px]">Статьи</p>
            <div className="flex items-center gap-2">
              <p className="text-base text-hardest">Все статьи</p>
              <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
            </div>
          </div>
          <div className="flex gap-10 flex-wrap">
            {articles.map(card => (
              <ArticleCard
                key={card.id}
                date={card.date}
                title={card.title}
                description={card.description}
                img={card.img}
              />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Main