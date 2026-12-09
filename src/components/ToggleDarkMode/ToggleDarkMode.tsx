import useDarkMode from '../../hook/useDarkMode';
import Moon from '../../img/moon.png';
import Sun from '../../img/sun.png';

const ToggleDarkMode = () => {
    const [colorTheme, setTheme] = useDarkMode();

    return (
        <button
            type='button'
            aria-label={colorTheme === 'light' ? 'Activar el modo claro' : 'Activar el modo oscuro'}
            className='w-[50px] h-[25px] rounded-[20px] border border-gray-500 bg-white relative flex items-center justify-around'
            onClick={() => setTheme(colorTheme)}
        >
            <img className='w-[15px] h-[15px]' src={Sun} alt='' />
            <img className='w-[15px] h-[15px]' src={Moon} alt='' />
            <div
                className={`w-[25px] h-[25px] rounded-full bg-bookmark-grey absolute cursor-pointer ${colorTheme === 'light' ? 'left-0' : 'right-0'}`}
            ></div>
        </button>
    );
};

export default ToggleDarkMode;
