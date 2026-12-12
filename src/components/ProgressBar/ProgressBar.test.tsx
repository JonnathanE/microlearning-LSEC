import { render, screen } from '@testing-library/react';
import ProgressBar from './ProgressBar';

describe('<ProgressBar />', () => {
    test('shows the value as the bar width', () => {
        render(<ProgressBar value={40} />);
        const bar = screen.getByRole('progressbar');
        expect(bar).toHaveAttribute('aria-valuenow', '40');
        expect(bar.firstChild).toHaveStyle({ width: '40%' });
    });

    test('keeps the value between 0 and 100', () => {
        const { rerender } = render(<ProgressBar value={150} />);
        expect(screen.getByRole('progressbar').firstChild).toHaveStyle({ width: '100%' });
        rerender(<ProgressBar value={NaN} />);
        expect(screen.getByRole('progressbar').firstChild).toHaveStyle({ width: '0%' });
    });
});
