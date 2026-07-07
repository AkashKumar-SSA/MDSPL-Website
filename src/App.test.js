import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Magadh dashboard shell', () => {
  render(<App />);
  expect(screen.getByLabelText(/Magadh navigation/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Cash Order/i })).toBeInTheDocument();
});

test('renders Cash Order content for the cash-order route', () => {
  window.history.replaceState(null, '', '#/cash-order');
  render(<App />);
  expect(screen.getByRole('heading', { name: /Cash Order/i })).toBeInTheDocument();
});
