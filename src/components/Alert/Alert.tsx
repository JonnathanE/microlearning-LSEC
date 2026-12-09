import type { ReactNode } from 'react';
import { IconContext } from 'react-icons';
import { MdInfoOutline, MdErrorOutline } from 'react-icons/md';
import { IoMdCheckmarkCircleOutline } from 'react-icons/io';
import { AiOutlineWarning } from 'react-icons/ai';

export type Severity = 'info' | 'error' | 'success' | 'warning' | 'dark';

const SEVERITY_STYLES: Record<Severity, string> = {
    info: 'text-blue-700 bg-blue-100 dark:bg-blue-200 dark:text-blue-800',
    error: 'text-red-700 bg-red-100 dark:bg-red-200 dark:text-red-800',
    success: 'text-green-700 bg-green-100 dark:bg-green-200 dark:text-green-800',
    warning: 'text-yellow-700 bg-yellow-100 dark:bg-yellow-200 dark:text-yellow-800',
    dark: 'text-gray-700 bg-gray-100 dark:bg-gray-700 dark:text-gray-300',
};

const Alert = ({ severity = 'info', children }: { severity?: Severity; children: ReactNode }) => {
    return (
        <div className={`flex p-4 mb-4 text-sm rounded-lg ${SEVERITY_STYLES[severity]}`}>
            <IconContext.Provider value={{ className: 'inline shrink-0 mr-3 w-5 h-5' }}>
                {severity === 'info' && <MdInfoOutline />}
                {severity === 'error' && <MdErrorOutline />}
                {severity === 'success' && <IoMdCheckmarkCircleOutline />}
                {severity === 'warning' && <AiOutlineWarning />}
                {severity === 'dark' && <MdInfoOutline />}
                {children}
            </IconContext.Provider>
        </div>
    );
};

export default Alert;
