import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Home from './Home';

describe('Home Component Unit Tests', () => {
  test('renders main welcome heading and mission statement', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );

    expect(
      screen.getByRole('heading', { name: /Welcome to My Personal Portfolio/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: /Mission Statement/i })
    ).toBeInTheDocument();
  });

  test('renders Learn More About Me navigation link', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );

    const aboutLink = screen.getByRole('link', { name: /Learn More About Me/i });
    expect(aboutLink).toBeInTheDocument();
    expect(aboutLink).toHaveAttribute('href', '/about');
  });
});