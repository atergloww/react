const ArticleCard = ({
    date,
    title,
    description,
    img

}) => {
    return (
        <div className="flex flex-col w-[376px] h-[420px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] hover:shadow-[4px_8px_16px_0_rgb(255_102_51_/_0.2)]">
            <img src={img} alt="" className="w-full h-[165px] object-cover" />
            <div className="h-full p-[10px] flex flex-col justify-between">
                <div className="flex flex-col gap-[10px]">
                    <p className="text-xs text-hard">{date}</p>
                    <p className="font-bold text-lg">{title}</p>
                    <p className="text-base">{description}</p>
                </div>
                <div className="w-[140px] h-10 btn bg-secondaryMuted text-secondary text-base hover:text-white hover:bg-secondary">Подробнее</div>
            </div>
        </div>
    )
}
export default ArticleCard