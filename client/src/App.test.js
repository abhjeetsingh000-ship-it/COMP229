import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio navigation brand', () => {
  render(<App />);
  expect(screen.getByText(/MyPortfolio/i)).toBeInTheDocument();
});