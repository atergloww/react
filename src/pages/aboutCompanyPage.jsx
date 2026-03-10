import Header from "../components/header"
import Footer from "../components/footer"

const AboutCompany = () => {
  return (
    <>
      <div className="bg-bgPage min-h-screen flex flex-col">
        <Header/>
        <div className="flex-1 overflow-auto w-full flex flex-col items-center pt-[29px] pb-[80px] relative">
            <div className="w-[1208px] flex gap-4 items-center mb-6">
                <p className="text-xs">Главная</p>
                <img src={"./src/assets/icons/arrow-right.svg"} alt="" className="w-6"/>
                <p className="text-hard text-xs">О компании</p>
            </div>
            <div className="w-[1208px] h-[372px] mt-6 z-[1]">
                <p className="ml-[30px] font-bold text-[64px]">О компании</p>
                <p className="ml-[30px] text-primary text-2xl font-bold mt-4 w-[590px]">Мы непрерывно развиваемся и<br /> работаем над совершенствованием сервиса, заботимся о наших клиентах,<br /> стремимся к лучшему будущему.</p>
            </div>
            <img src={"./src/assets/images/about-company-background.svg"} alt="" className="w-[1345px] absolute top-[52px]"/>

            <div className="w-[1208px] mt-[120px] flex justify-between">
                <div className="flex gap-[10px] items-start">
                    <img src={"./src/assets/icons/check.svg"} alt="" className="w-[30px]" />
                    <div className="w-[217px]">
                        <p className="text-xl">Мы занимаемся розничной торговлей</p>
                        <p className="text-2xl font-bold mt-4">Более 20 лет.</p>
                    </div>
                </div>
                <div className="flex gap-[10px] items-start">
                    <img src={"./src/assets/icons/check.svg"} alt="" className="w-[30px]" />
                    <div className="w-[315px]">
                        <p className="text-xl">Основная миссия компании</p>
                        <p className="text-2xl font-bold mt-4">Максимальное качество товаров и услуг по доступной цене.</p>
                    </div>
                </div>
                <div className="flex gap-[10px] items-start">
                    <img src={"./src/assets/icons/check.svg"} alt="" className="w-[30px]" />
                    <div className="w-[405px]">
                        <p className="text-xl">Отличительная черта нашей сети</p>
                        <p className="text-2xl font-bold mt-4">Здоровая и полезная продукция местного производства внаших магазинах.</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-10 mt-[120px]">
                <img src="/logo.svg" alt="" className="h-[103px]"/>
                <div className="flex items-center">
                    <div class="m-auto inline-block overflow-hidden">
                        <div class="h-11 w-8 origin-top-left -rotate-45 transform bg-secondaryMuted"></div>
                    </div>
                    <div className="w-[805px] h-[96px] bg-secondaryMuted rounded-[16px] flex items-center justify-center text-secondary text-2xl font-bold">
                        Спасибо за то, что вы с нами. Северяночка, везет всегда!
                    </div>
                </div>
            </div>
        </div>
        <Footer selection="about_comp"/>
      </div>
    </>
  )
}

export default AboutCompany