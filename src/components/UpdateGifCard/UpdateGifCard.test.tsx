import { render, screen } from '@testing-library/react';
import UpdateGifCard from './UpdateGifCard';

describe('<UpdateGifCard />', () => {

    test('CP59 renders content', () => {
        render(<UpdateGifCard content={{ _id: '1' }} />);
        screen.getByText('Gif de la lengua de señas');
    });

});
