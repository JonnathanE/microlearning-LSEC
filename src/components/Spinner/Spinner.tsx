const Spinner = () => {
    return (
        <svg className='spinner' viewBox='0 0 50 50'>
            <title>Cargando</title>
            <circle className='path' cx='25' cy='25' r='20' fill='none' strokeWidth='5'></circle>
        </svg>
    );
};

export default Spinner;
