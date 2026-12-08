import { render, screen } from '@testing-library/react';
import UpdateGif from './UpdateGif';

describe('<UpdateGif />', () => {

    test('CP43 renders content', () => {
        render(<UpdateGif content={{ _id: '1' }} />);
        screen.getByText('Gif de la lengua de señas');
    });

});
