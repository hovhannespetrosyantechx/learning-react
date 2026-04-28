import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('shows the empty state on first render', () => {
    render(<App />);

    expect(screen.getByText(/click anywhere/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /undo/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /redo/i })).toBeDisabled();
    expect(screen.getByText('points').nextElementSibling).toHaveTextContent('0');
  });

  it('adds points and supports undo, redo, and clear actions', () => {
    const { container } = render(<App />);
    const canvas = container.querySelector('.canvas-wrap');

    if (!canvas) {
      throw new Error('Canvas element was not rendered');
    }

    jest.spyOn(canvas, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      width: 400,
      height: 300,
      top: 0,
      right: 400,
      bottom: 300,
      left: 0,
      toJSON: () => ({}),
    });

    fireEvent.click(canvas, { clientX: 50, clientY: 80 });
    fireEvent.click(canvas, { clientX: 120, clientY: 160 });

    expect(screen.getByText('P1')).toBeInTheDocument();
    expect(screen.getByText('P2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /undo/i })).toBeEnabled();

    fireEvent.click(screen.getByRole('button', { name: /undo/i }));
    expect(screen.queryByText('P2')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /redo/i })).toBeEnabled();

    fireEvent.click(screen.getByRole('button', { name: /redo/i }));
    expect(screen.getByText('P2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /clear/i }));
    expect(screen.queryByText('P1')).not.toBeInTheDocument();
    expect(screen.queryByText('P2')).not.toBeInTheDocument();
    expect(screen.getByText(/click anywhere/i)).toBeInTheDocument();
  });
});
