const ReviewCard = ({
    name,
    rating,
    date,
    text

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
        <>  
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                    <div className="w-[36px] h-[36px] rounded-full border border-lightest p-[10px]">
                        <img src={"./src/assets/icons/user.svg"} alt="" className="w-4"/>
                    </div>
                    <p className="text-lg">{name}</p>
                </div>
                <div className="flex items-center gap-4">
                    <RatingStars rating={rating} />
                    <p className="text-hard text-xs">{date}</p>
                </div>
                <p className="text-base w-[690px]">{text}</p>
            </div>
        </>
    )
}
export default ReviewCard