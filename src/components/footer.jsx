import PropTypes from 'prop-types';

const Footer = ({ selection }) => {
  return (
    <>
      <div className="relative w-full h-[126px] px-[116px] bg-[#F9F4E2] flex flex-col items-end justify-center gap-2">
        <div className="absolute w-full h-full right-0 bg-[url('./src/assets/images/footer-background.svg')]"></div>
        <div className="w-full flex justify-between items-center z-[1]">
            <div className="flex items-center gap-10">
                <img src={"./src/assets/icons/logo-mini.svg"} alt="" />
                <a href='/aboutcompany' className={`text-xs ${selection === 'about_comp' ? 'text-primary' : ''}`}>О компании</a>
                <a href='/vacancies' className={`text-xs ${selection === 'vacancies' ? 'text-primary' : ''}`}>Вакансии</a>
                <a href='/contacts' className={`text-xs ${selection === 'contacts' ? 'text-primary' : ''}`}>Контакты</a>
                <p className="text-xs">Статьи</p>
                <p className="text-xs">Политика обработки персональных данных</p>
            </div>
            <div className="flex items-center gap-10">
                <div className="h-6 flex items-center gap-4">
                    <img src={"./src/assets/icons/instagram.svg"} alt="" />
                    <img src={"./src/assets/icons/vkontakte.svg"} alt="" />
                    <img src={"./src/assets/icons/facebook.svg"} alt="" />
                    <img src={"./src/assets/icons/ok.svg"} alt="" />
                </div>
                <div className="flex items-center gap-2">
                    <img src={"./src/assets/icons/phone.svg"} alt="" />
                    <p className="text-base">8 800 777 33 33</p>
                </div>
            </div>
        </div>
        <div className="flex items-center gap-2 z-[1]">
            <p className="text-xs">Дизайн</p>
            <img src={"./src/assets/icons/logo-zasovskiy-small-black.svg"} alt="" />
        </div>
      </div>
    </>
  )
}

Footer.propTypes = {
  selection: PropTypes.oneOf(['about_comp', 'contacts', 'vacancies'])
};

export default Footer