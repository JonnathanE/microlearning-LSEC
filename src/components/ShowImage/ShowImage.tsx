import { useState } from 'react';
import LoaderImage from '../../components/LoaderImage/LoaderImage';

interface ShowImageProps {
    name: string;
    url: string | undefined;
    /** classes of the image */
    styles?: string;
    /** text while it loads */
    alternative?: string;
    /** classes of the placeholder while it loads; 'not' uses the default size */
    styleLazy?: string;
}

const ShowImage = ({ name, url, styles, alternative = 'Cargando recurso...', styleLazy = 'not' }: ShowImageProps) => {
    const [loaded, setLoaded] = useState(false);

    const onLoad = () => {
        setLoaded(true);
    };

    return (
        <>
            <img
                src={url}
                alt={name}
                className={styles ? styles : 'w-32 h-32 sm:w-72 sm:h-72'}
                style={{ display: loaded ? 'block' : 'none' }}
                onLoad={onLoad}
            />
            {!loaded && (
                <div
                    className={
                        styleLazy === 'not'
                            ? 'w-32 h-32 sm:w-72 sm:h-72 bg-gray-300 flex flex-col items-center justify-center'
                            : styleLazy
                    }
                >
                    <div>
                        <span className='text-white font-bold mb-6 text-center'>{alternative}</span>
                        <LoaderImage />
                    </div>
                </div>
            )}
        </>
    );
};

export default ShowImage;
