import ToggleDarkMode from '../ToggleDarkMode/ToggleDarkMode';
import UserDropdown from '../UserDropdown/UserDropsown';

const NavbarAdmin = () => {
    return (
        <div className='h-[50px] border-b-[0.5px] border-gray-200 flex items-center text-sm text-gray-500 dark:bg-gray-800'>
            <div className='w-full p-5 flex items-center justify-end'>
                <div className='flex items-center'>
                    <div className='flex items-center mr-5 relative'>
                        <ToggleDarkMode />
                    </div>
                    <div className='flex items-center mr-5 relative'>
                        <UserDropdown />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NavbarAdmin;
