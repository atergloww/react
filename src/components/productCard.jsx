const ProductCard = ({
    price,
    price_nocard,
    name,
    rating,
    sale,
    img,
    href,
    quantity

}) => {
    const RatingStars = ({ rating }) => {
        return (
            <div className="flex gap-1">
            {[...Array(5)].map((_, index) => {
                const starNumber = index + 1;

                if (starNumber <= Math.floor(rating)) {
                    // Целая звезда
                    return (
                        <img
                            key={index}
                            src="./src/assets/icons/star-filled.svg"
                            className="w-4 h-4"
                            alt="full star"
                        />
                    );
                } else if (starNumber === Math.ceil(rating) && !Number.isInteger(rating)) {
                    // Половина звезды (если рейтинг не целый и это последняя неполная звезда)
                    return (
                    <img
                        key={index}
                        src="./src/assets/icons/star-half.svg"
                        className="w-4 h-4"
                        alt="half star"
                    />
                    );
                } else {
                    // Пустая звезда
                    return (
                    <img
                        key={index}
                        src="./src/assets/icons/star-empty.svg"
                        className="w-4 h-4"
                        alt="empty star"
                    />
                    );
                }
            })}
            </div>
        );
    };

    return (
        <a href={href} className="flex flex-col w-[272px] h-[349px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] hover:shadow-[4px_8px_16px_0_rgb(255_102_51_/_0.2)]">
            <div className="h-[160px] relative">
                <img src={img} alt="" className="absolute top-0 w-full h-full object-contain" />
                <div className="w-8 h-8 opacity-50 bg-lightest rounded-sm absolute top-2 right-2 flex items-center justify-center">
                    <img src={"./src/assets/icons/heart.svg"} alt="" className="h-6"/>
                </div>
                {sale && (
                    <div className="bg-primary rounded-sm absolute bottom-2 left-2 text-white text-base px-2 py-1">{sale}%</div>
                )}
                {quantity && (
                    <div className="flex items-center gap-1 absolute top-2 left-2">
                        <img src={"./src/assets/icons/shopping-cart-black.svg"} alt=""/>
                        <p className="text-lg font-bold">{quantity}</p>
                    </div>
                )}
            </div>
            <div className="p-2 flex flex-col gap-2">
                <div className={`h-[45px] flex justify-between ${price_nocard ? 'items-end' : ''}`}>
                    <div className="flex flex-col">
                        <p className="font-bold text-lg">{price} ₽</p>
                        {price_nocard && (<p className="text-light text-xs">С картой</p>)}
                    </div>
                    {price_nocard && (
                        <div className="flex flex-col items-end">
                            <p className="text-base text-hardest">{price_nocard} ₽</p>
                            <p className="text-light text-xs">Обычная</p>
                        </div>
                    )}
                </div>
                <p className="text-[16px] h-[48px]">{name}</p>
                <RatingStars rating={rating} />
                <div className="btn h-10 border border-secondary text-secondary text-base hover:text-white hover:bg-primary hover:border-none">В корзину</div>
            </div>
        </a>
    )
}
export default ProductCard