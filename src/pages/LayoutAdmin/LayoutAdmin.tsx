import type { ReactNode } from 'react';
import NavbarAdmin from '../../components/NavbarAdmin/NavbarAdmin';
import Sidebar from '../../components/Sidebar/Sidebar';

const LayoutAdmin = ({ children }: { children: ReactNode }) => {
    return (
        <div className='flex w-full font-sans text-gray-900'>
            <Sidebar />
            <div className='flex-6 dark:bg-gray-800'>
                <NavbarAdmin />
                {children}
            </div>
        </div>
    );
};

export default LayoutAdmin;
