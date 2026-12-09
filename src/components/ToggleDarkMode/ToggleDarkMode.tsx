import useDarkMode from '../../hook/useDarkMode';

import Sun from '../../img/sun.png';
import Moon from '../../img/moon.png';

const ToggleDarkMode = () => {
    const [colorTheme, setTheme] = useDarkMode();

    return (
        <div
            className='w-[50px] h-[25px] rounded-[20px] border border-gray-500 bg-white relative flex items-center justify-around'
            onClick={() => setTheme(colorTheme)}
        >
            <img className='w-[15px] h-[15px]' src={Sun} />
            <img className='w-[15px] h-[15px]' src={Moon} />
            <div
                className={`w-[25px] h-[25px] rounded-full bg-bookmark-grey absolute cursor-pointer ${colorTheme === 'light' ? 'left-0' : 'right-0'}`}
            ></div>
        </div>
    );
};

export default ToggleDarkMode;
