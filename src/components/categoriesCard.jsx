const CategoriesCard = ({
    size,
    title,
    img,
    href

}) => {
    const widthClass = size === 'big' ? 'w-[584px]' : 'w-[272px]';
    return (
        <>
            <a href={href} className={`${widthClass} h-[200px] bg-white shadow-[1px_2px_4px_0_rgb(112_192_91_/_0.1)] relative hover:cursor-pointer`}>
                <img src={img} alt="" className="absolute w-full h-full object-cover" />
                <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-secondary hover:h-[85%] hover:from-primary"></div>
                <p className="absolute bottom-[10px] left-[11px] font-bold text-lg text-white">{title}</p>
            </a>
        </>
        
    )
}
export default CategoriesCard