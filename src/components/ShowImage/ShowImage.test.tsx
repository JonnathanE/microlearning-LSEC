import { render, screen } from '@testing-library/react';
import ShowImage from './ShowImage';

describe('<ShowImage />', () => {

    test('CP45 display image', () => {
        render(<ShowImage name='test image' url='http://image.com' />);
        expect(screen.getByAltText('test image')).toHaveAttribute('src', 'http://image.com');
    });

});
