const VacanciesCard = ({
    position,
    requirements,
    responsibilities,
    conditions,
    phone_num

}) => {

    return (
        <>  
            <div className="w-[376px] h-[550px] bg-white rounded-sm p-8 shadow-[1px_2px_2px_0_rgb(0_0_0_/_0.1)] flex flex-col gap-4">
                <p className="text-2xl font-bold">{position}</p>
                <div>
                    <p className="text-lg mb-2">Требования</p>
                    <p className="text-base">{requirements}</p>
                </div>
                <div>
                    <p className="text-lg mb-2">Обязанности</p>
                    <p className="text-base">{responsibilities}</p>
                </div>
                <div>
                    <p className="text-lg mb-2">Условия</p>
                    <p className="text-base">{conditions}</p>
                </div>
                <div>
                    <p className="text-lg mb-2">Звоните</p>
                    <div className="flex items-center gap-[10px]">
                        <img src={"./src/assets/icons/phone.svg"} alt="" className="h-[30px]"/>
                        <p className="text-lg underline">{phone_num}</p>
                    </div>
                </div>
            </div>
        </>
    )
}
export default VacanciesCard