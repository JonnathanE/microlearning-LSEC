import { render, screen } from '@testing-library/react';
import UpdateIcon from './UpdateIcon';

describe('<UpdateIcon />', () => {

    test('CP34 renders content', () => {
        render(<UpdateIcon lesson={{ _id: '1' }} />);
        screen.getByLabelText('Actualizar icono');
    });

});
