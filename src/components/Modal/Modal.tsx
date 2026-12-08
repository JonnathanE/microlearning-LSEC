import type { ReactNode } from 'react';

const Modal = ({ children }: { children: ReactNode }) => {
    return (
        <div className='z-50 fixed pt-28 left-0 top-0 w-full h-full overflow-auto bg-gray-700/30'>
            {children}
        </div>
    )
}

export default Modal;
