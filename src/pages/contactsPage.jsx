import Header from "../components/header"
import Footer from "../components/footer"

const Contacts = () => {
  return (
    <>
      <div className="bg-bgPage min-h-screen flex flex-col">
        <Header/>
        <div className="flex-1 overflow-auto w-full flex flex-col items-center pt-[29px] pb-[80px]">
            <div className="w-[1208px] flex gap-4 items-center mb-6">
                <p className="text-xs">Главная</p>
                <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
                <p className="text-hard text-xs">Контакты</p>
            </div>
            <p className="w-[1208px] font-bold text-[64px]">Контакты</p>
            <div className="w-[1208px] flex gap-[80px] mt-10">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <img src={"./src/assets/icons/home.svg"} alt="" className="h-[30px]"/>
                        <p className="text-2xl">Бухгалтерия, склад</p>
                    </div>
                    <p className="text-2xl underline ml-[38px] font-bold">+7 82140 92619</p>
                </div>
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <img src={"./src/assets/icons/percent.svg"} alt="" className="h-[30px]"/>
                        <p className="text-2xl">Вопросы по системе лояльности</p>
                    </div>
                    <p className="text-2xl underline ml-[38px] font-bold">+7 908 716 33 97</p>
                </div>
            </div>
            <div className="mt-[120px]">
                <div className="w-[1208px] mb-10">
                    <p className="font-bold text-[36px]">Наши магазины</p>
                </div>
                <div className="flex gap-6 mb-8">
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
                <div className="flex gap-[80px] mb-8">
                    <div className="flex flex-col items-start gap-2">
                        <img src={"./src/assets/icons/logo-voshod.svg"} alt="" className="h-5"/>
                        <div className="flex items-center gap-2">
                            <img src={"./src/assets/icons/home.svg"} alt="" className="h-[30px]"/>
                            <p className="text-lg">ул. Дорожная 10</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <img src={"./src/assets/icons/phone.svg"} alt="" className="h-[30px]"/>
                            <p className="text-lg underline">+7 904 271 35 90</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-start gap-2">
                        <img src={"./src/assets/icons/logo-parys.svg"} alt="" className="h-5"/>
                        <div className="flex items-center gap-2">
                            <img src={"./src/assets/icons/home.svg"} alt="" className="h-[30px]"/>
                            <p className="text-lg">ул. Советская 87</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <img src={"./src/assets/icons/phone.svg"} alt="" className="h-[30px]"/>
                            <p className="text-lg underline">+7 82140 91330</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-start gap-2">
                        <img src={"./src/assets/icons/logo-ryabinushka.svg"} alt="" className="h-5"/>
                        <div className="flex items-center gap-2">
                            <img src={"./src/assets/icons/home.svg"} alt="" className="h-[30px]"/>
                            <p className="text-lg">ул. Заводская 16</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <img src={"./src/assets/icons/phone.svg"} alt="" className="h-[30px]"/>
                            <p className="text-lg underline">+7 82140 91101</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-start gap-2">
                        <img src={"./src/assets/icons/logo-pelis.svg"} alt="" className="h-5"/>
                        <div className="flex items-center gap-2">
                            <img src={"./src/assets/icons/home.svg"} alt="" className="h-[30px]"/>
                            <p className="text-lg">ул. Рабочая 1</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <img src={"./src/assets/icons/phone.svg"} alt="" className="h-[30px]"/>
                            <p className="text-lg underline">+7 82140 91300</p>
                        </div>
                    </div>
                </div>
                <img src={"./src/assets/images/map-contacts.png"} alt="" className="w-[1208px] h-[354px] object-cover"/>
            </div>
        </div>
        <Footer selection="contacts"/>
      </div>
    </>
  )
}

export default Contacts