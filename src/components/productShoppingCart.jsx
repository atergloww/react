const ProductShoppingCart = ({
    price,
    price_nocard,
    name,
    sale,
    img,
    quantity,
    inStock

}) => {
    const full_price = price * quantity;
    const full_price_nocard = price_nocard * quantity;

    return (
        <div className={`${!inStock ? 'opacity-[50%]' : ''} relative flex justify-between w-[876px] min-h-[72px] bg-white rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] hover:shadow-[4px_8px_16px_0_rgb(255_102_51_/_0.2)]`}>
            <div className={`${inStock ? 'bg-secondary' : 'bg-white'} absolute left-2 top-[-8px] btn w-6 h-6 border border-light`}>
                <img src={"./src/assets/icons/check-mark.svg"} alt="" className="w-4"/>
            </div>
            <div className="flex gap-2">
                <img src={img} alt="" className="w-[80px] h-[60px] rounded-sm shadow-[1px_2px_4px_0_rgb(0_0_0_/_0.1)] object-contain" />
                <div className="py-[10px] flex flex-col gap-[10px]">
                    <p className="text-[16px]">{name}</p>
                    <div className="flex gap-2">
                        <div className="flex flex-col">
                            <p className="text-xs font-bold">{price.toFixed(2).replace('.', ',')} ₽</p>
                            {price_nocard && (<p className="text-light text-xs">С картой</p>)}
                        </div>
                        {price_nocard && (
                            <div className="flex flex-col items-end">
                                <p className="text-xs text-hardest">{price_nocard.toFixed(2).replace('.', ',')} ₽</p>
                                <p className="text-light text-xs">Обычная</p>
                            </div>
                        )}
                        <p className="text-xs text-hardest">за шт.</p>
                        {sale && (
                            <div className="bg-primary rounded-sm text-white text-base px-2 py-1">{sale}%</div>
                        )}
                    </div>
                </div>
            </div>

            {inStock && (
                <div className="absolute top-2 right-[136px] w-[100px] h-10 btn bg-secondary text-white gap-2">
                    <img src={"./src/assets/icons/minus.svg"} alt="" />
                    <p className="text-base">{quantity}</p>
                    <img src={"./src/assets/icons/plus.svg"} alt="" />
                </div>
            )}
            
            {inStock ? (
                <div className="flex flex-col items-end p-2">
                    <p className="text-lg font-bold">{full_price.toFixed(2).replace('.', ',')} ₽</p>
                    {sale && (
                        <p className="text-hard text-base relative">
                            {full_price_nocard.toFixed(2).replace('.', ',')} ₽
                            <div className="absolute top-1/2 right-0 h-[1px] w-[58px] bg-hard"></div>
                        </p>
                    )}
                </div>
            ) : (
                <p className="text-base p-2">Нет в наличии</p>
            )}

        </div>
    )
}
export default ProductShoppingCart