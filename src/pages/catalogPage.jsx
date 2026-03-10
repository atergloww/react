import Header from "../components/header"
import Footer from "../components/footer"
import CategoriesCard from "../components/categoriesCard"

const categories = [
  {
    id: 1,
    size: 'big',
    title: 'Молоко, сыр, яйцо',
    img: './src/assets/images/categories1.png',
    href: '/category'
  },
  {
    id: 2,
    size: 'small',
    title: 'Хлеб',
    img: './src/assets/images/categories2.png',
    href: '#'
  },
  {
    id: 3,
    size: 'small',
    title: 'Фрукты и овощи',
    img: './src/assets/images/categories3.png',
    href: '#'
  },
  {
    id: 4,
    size: 'small',
    title: 'Замороженные продукты',
    img: './src/assets/images/categories4.png',
    href: '#'
  },
  {
    id: 5,
    size: 'small',
    title: 'Напитки',
    img: './src/assets/images/categories5.png',
    href: '#'
  },
  {
    id: 6,
    size: 'small',
    title: 'Кондитерские изделия',
    img: './src/assets/images/categories6.png',
    href: '#'
  },
  {
    id: 7,
    size: 'small',
    title: 'Чай, кофе',
    img: './src/assets/images/categories7.png',
    href: '#'
  },
  {
    id: 8,
    size: 'small',
    title: 'Бакалея',
    img: './src/assets/images/categories8.png',
    href: '#'
  },
  {
    id: 9,
    size: 'small',
    title: 'Здоровое питание',
    img: './src/assets/images/categories9.png',
    href: '#'
  },
  {
    id: 10,
    size: 'big',
    title: 'Зоотовары',
    img: './src/assets/images/categories10.png',
    href: '#'
  },
  {
    id: 11,
    size: 'small',
    title: 'Детское питание',
    img: './src/assets/images/categories11.png',
    href: '#'
  },
  {
    id: 12,
    size: 'big',
    title: 'Мясо, птица, колбаса',
    img: './src/assets/images/categories12.png',
    href: '#'
  },
  {
    id: 13,
    size: 'small',
    title: 'Непродовольственные товары',
    img: './src/assets/images/categories13.png',
    href: '#'
  }
];

const Catalog = () => {
  return (
    <>
        <div className="bg-bgPage min-h-screen flex flex-col">
          <Header />
          <div className="flex-1 overflow-auto w-full flex flex-col items-center pt-[29px] pb-[80px]">
            <div className="w-[1208px] flex gap-4 items-center mb-6">
                <p className="text-xs">Главная</p>
                <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
                <p className="text-hard text-xs">Каталог</p>
            </div>
            <p className="w-[1208px] font-bold text-[64px]">Каталог</p>
            <div className="w-[1208px] mt-[60px] flex flex-wrap gap-10">
                {categories.map(card => (
                  <CategoriesCard
                    key={card.id}
                    size={card.size}
                    title={card.title}
                    img={card.img}
                    href={card.href}
                  />
                ))}
            </div>
          </div>
          <Footer />
        </div>
    </>
  )
}

export default Catalog