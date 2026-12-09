/**
 * Horizontal progress bar
 * @param value percentage, from 0 to 100
 */
const ProgressBar = ({ value }: { value: number }) => {
    const percent = Math.min(100, Math.max(0, value || 0));

    return (
        <div
            className='h-2.5 overflow-hidden rounded-[5px] bg-[#eeeeee]'
            role='progressbar'
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(percent)}
        >
            <div
                className='h-full rounded-[5px] bg-[#1a90ff] transition-[width] duration-400 ease-linear'
                style={{ width: `${percent}%` }}
            />
        </div>
    );
};

export default ProgressBar;
