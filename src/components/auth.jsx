const Auth = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <>
            <div className="w-full h-full absolute top-0 right-0 z-10 bg-primaryMuted/80 flex justify-center items-center" onClick={handleOverlayClick}>
                <div className="w-[420px] h-[431px] bg-white rounded-sm shadow-[8px_16px_32px_0_rgb(255_102_51_/_0.2)] relative flex justify-center">
                    <button onClick={onClose} className="flex items-center justify-center w-10 h-10 bg-lightest absolute top-0 right-0">
                        <img src={"./src/assets/icons/close.svg"} alt="" />
                    </button>
                    <div className="w-[260px] flex flex-col gap-8 items-center justify-end pb-10">
                        <p className="font-bold text-2xl">Вход</p>
                        <div>
                            <label for="phone_num" className="text-hard text-lg">Телефон</label>
                            <input id="phone_num" type="text" className="px-4 text-2xl border border-secondary rounded-[4px] w-full h-[60px] focus:shadow-[4px_8px_16px_0_rgb(112_192_91/_0.2)]" />
                        </div>
                        <div className="btn bg-primaryMuted text-primary text-2xl w-full h-[68px]">Вход</div>
                        <div className="h-8 w-full flex justify-between">
                            <div className="w-[121px] btn text-xs text-secondary border border-secondary">Регистрация</div>
                            <div className="w-[121px] btn text-xs">Забыли пароль?</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Auth