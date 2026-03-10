import Header from "../components/header"
import Footer from "../components/footer"
import VacanciesCard from "../components/vacanciesCard"

const cards = [
  {
    id: 1,
    position: 'Должность',
    requirements: 'Текст про требования текст про требования текст про требования текст про требования текст про требования',
    responsibilities: 'Текст про обязаности текст про обязаности текст про обязаности текст про обязаности текст про обязаности',
    conditions: 'Текст про условия текст про условия текст про условия текст про условия текст про условия текст про условия',
    phone_num: '+7 904 271 35 90'
  },
  {
    id: 2,
    position: 'Должность',
    requirements: 'Текст про требования текст про требования текст про требования текст про требования текст про требования',
    responsibilities: 'Текст про обязаности текст про обязаности текст про обязаности текст про обязаности текст про обязаности',
    conditions: 'Текст про условия текст про условия текст про условия текст про условия текст про условия текст про условия',
    phone_num: '+7 904 271 35 90'
  },
  {
    id: 3,
    position: 'Должность',
    requirements: 'Текст про требования текст про требования текст про требования текст про требования текст про требования',
    responsibilities: 'Текст про обязаности текст про обязаности текст про обязаности текст про обязаности текст про обязаности',
    conditions: 'Текст про условия текст про условия текст про условия текст про условия текст про условия текст про условия',
    phone_num: '+7 904 271 35 90'
  },
  {
    id: 4,
    position: 'Должность',
    requirements: 'Текст про требования текст про требования текст про требования текст про требования текст про требования',
    responsibilities: 'Текст про обязаности текст про обязаности текст про обязаности текст про обязаности текст про обязаности',
    conditions: 'Текст про условия текст про условия текст про условия текст про условия текст про условия текст про условия',
    phone_num: '+7 904 271 35 90'
  },
  {
    id: 5,
    position: 'Должность',
    requirements: 'Текст про требования текст про требования текст про требования текст про требования текст про требования',
    responsibilities: 'Текст про обязаности текст про обязаности текст про обязаности текст про обязаности текст про обязаности',
    conditions: 'Текст про условия текст про условия текст про условия текст про условия текст про условия текст про условия',
    phone_num: '+7 904 271 35 90'
  },
  {
    id: 6,
    position: 'Должность',
    requirements: 'Текст про требования текст про требования текст про требования текст про требования текст про требования',
    responsibilities: 'Текст про обязаности текст про обязаности текст про обязаности текст про обязаности текст про обязаности',
    conditions: 'Текст про условия текст про условия текст про условия текст про условия текст про условия текст про условия',
    phone_num: '+7 904 271 35 90'
  }
]

const Vacancies = () => {
  return (
    <>
      <div className="bg-bgPage min-h-screen flex flex-col">
        <Header/>
        <div className="flex-1 overflow-auto w-full flex flex-col items-center pt-[29px] pb-[80px]">
          <div className="w-[1208px] flex gap-4 items-center mb-6">
            <p className="text-xs">Главная</p>
            <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
            <p className="text-hard text-xs">Вакансии</p>
          </div>
          <p className="w-[1208px] font-bold text-[64px]">Вакансии</p>
          <div className="w-[1208px] flex gap-10 flex-wrap mt-[60px]">
            {cards.map(card => (
              <VacanciesCard
                key={card.id}
                position={card.position}
                requirements={card.requirements}
                responsibilities={card.responsibilities}
                conditions={card.conditions}
                phone_num={card.phone_num}
              />
            ))}
          </div>
        </div>
        <Footer selection="vacancies"/>
      </div>
    </>
  )
}

export default Vacancies