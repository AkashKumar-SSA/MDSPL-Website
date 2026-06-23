import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Magadh dashboard shell', () => {
  render(<App />);
  expect(screen.getByLabelText(/Magadh navigation/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Cash Order/i })).toBeInTheDocument();
});
