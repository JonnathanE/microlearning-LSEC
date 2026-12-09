import { fireEvent, render, screen } from '@testing-library/react';
import useClickAway from './useClickAway';

const Box = ({ onClickAway }: { onClickAway: () => void }) => {
    const ref = useClickAway(onClickAway);
    return (
        <>
            <div ref={ref}>
                <button type='button'>dentro</button>
            </div>
            <button type='button'>fuera</button>
        </>
    );
};

describe('useClickAway', () => {
    test('calls the handler only for clicks outside the element', () => {
        const onClickAway = vi.fn();
        render(<Box onClickAway={onClickAway} />);
        fireEvent.click(screen.getByText('dentro'));
        expect(onClickAway).not.toHaveBeenCalled();
        fireEvent.click(screen.getByText('fuera'));
        expect(onClickAway).toHaveBeenCalledTimes(1);
    });
});
