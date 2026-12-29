import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { useCounter } from './context/CounterContext';

const display = () => screen.getByRole('status', { name: 'Current count' });

describe('Share a counter with React Context', () => {
  it('starts at 0', () => {
    render(<App />);
    expect(display()).toHaveTextContent('0');
  });

  it('Increment updates the sibling display', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Increment' }));
    await user.click(screen.getByRole('button', { name: 'Increment' }));

    expect(display()).toHaveTextContent('2');
  });

  it('Decrement updates the sibling display and never goes below 0', async () => {
    const user = userEvent.setup();
    render(<App />);
    const increment = screen.getByRole('button', { name: 'Increment' });
    const decrement = screen.getByRole('button', { name: 'Decrement' });

    await user.click(increment);
    await user.click(increment);
    await user.click(decrement);
    expect(display()).toHaveTextContent('1');

    await user.click(decrement);
    expect(display()).toHaveTextContent('0');
    expect(decrement).toBeDisabled();

    await user.click(decrement);
    expect(display()).toHaveTextContent('0');
  });

  it('useCounter outside the provider throws a helpful error', () => {
    // React logs the thrown error; keep the test output clean.
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    function Orphan() {
      useCounter();
      return null;
    }

    expect(() => render(<Orphan />)).toThrow(/useCounter must be used within a <CounterProvider>/);
    consoleError.mockRestore();
  });
});
