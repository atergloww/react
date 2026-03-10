import Header from "../components/header"
import Footer from "../components/footer"
import ProductCard from "../components/productCard"

const cards = [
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
  },
  {
    id: 5,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Г/Ц Блинчики с мясом вес, Россия',
    rating: 2,
    sale: -50,
    img: './src/assets/images/pancakes.png'
  },
  {
    id: 6,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Молоко ПРОСТОКВАШИНО паст. питьевое цельное отборное...',
    rating: 3,
    sale: -50,
    img: './src/assets/images/milk.png'
  },
  {
    id: 7,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Колбаса сырокопченая МЯСНАЯ ИСТОРИЯ Сальчион и Тоскан...',
    rating: 5,
    sale: -50,
    img: './src/assets/images/salami.png'
  },
  {
    id: 8,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Сосиски вареные МЯСНАЯ ИСТОРИЯ Молочные и С сыр...',
    rating: 4.5,
    sale: -50,
    img: './src/assets/images/sausages.png'
  },
  {
    id: 9,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Г/Ц Блинчики с мясом вес, Россия',
    rating: 2,
    sale: -50,
    img: './src/assets/images/pancakes.png'
  },
  {
    id: 10,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Молоко ПРОСТОКВАШИНО паст. питьевое цельное отборное...',
    rating: 3,
    sale: -50,
    img: './src/assets/images/milk.png'
  },
  {
    id: 11,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Колбаса сырокопченая МЯСНАЯ ИСТОРИЯ Сальчион и Тоскан...',
    rating: 5,
    sale: -50,
    img: './src/assets/images/salami.png'
  },
  {
    id: 12,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Сосиски вареные МЯСНАЯ ИСТОРИЯ Молочные и С сыр...',
    rating: 4.5,
    sale: -50,
    img: './src/assets/images/sausages.png'
  },
  {
    id: 13,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Г/Ц Блинчики с мясом вес, Россия',
    rating: 2,
    sale: -50,
    img: './src/assets/images/pancakes.png'
  },
  {
    id: 14,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Молоко ПРОСТОКВАШИНО паст. питьевое цельное отборное...',
    rating: 3,
    sale: -50,
    img: './src/assets/images/milk.png'
  },
  {
    id: 15,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Колбаса сырокопченая МЯСНАЯ ИСТОРИЯ Сальчион и Тоскан...',
    rating: 5,
    sale: -50,
    img: './src/assets/images/salami.png'
  },
  {
    id: 16,
    price: '44,50',
    price_nocard: '50,50',
    name: 'Сосиски вареные МЯСНАЯ ИСТОРИЯ Молочные и С сыр...',
    rating: 4.5,
    sale: -50,
    img: './src/assets/images/sausages.png'
  }
]

const SearchResult = () => {
  return (
    <>
      <div className="bg-bgPage min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 overflow-auto w-full flex flex-col items-center gap-[40px] py-[80px]">
          <div className="w-[1208px]">
            <p className="font-bold text-[36px] mb-6">Результат поиска</p>
            <p className="text-2xl">по запросу <span className="text-primary">Еда</span></p>
          </div>
          <div className="flex gap-10 flex-wrap justify-center">
            {cards.map(card => (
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
        <Footer />
      </div>
      
    </>
  )
}

export default SearchResult