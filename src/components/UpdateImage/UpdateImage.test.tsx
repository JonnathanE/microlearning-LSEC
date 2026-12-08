import { render, screen } from '@testing-library/react';
import UpdateImage from './UpdateImage';

describe('<UpdateImage />', () => {

    test('CP44 renders content', () => {
        render(<UpdateImage content={{ _id: '1' }} />);
        screen.getByText('Imágen Representativa');
    });

});
