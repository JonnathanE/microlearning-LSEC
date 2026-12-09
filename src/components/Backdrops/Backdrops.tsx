// Full-screen overlay with a spinner, shown while a page loads its data
const Backdrops = () => {
    return (
        <div
            className='fixed inset-0 z-1201 flex items-center justify-center bg-black/50 text-white'
            role='status'
            aria-label='Cargando'
        >
            <svg className='size-10 animate-spin' viewBox='22 22 44 44' aria-hidden='true'>
                <circle
                    cx='44'
                    cy='44'
                    r='20.2'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='3.6'
                    strokeLinecap='round'
                    strokeDasharray='80 200'
                />
            </svg>
        </div>
    );
};

export default Backdrops;
