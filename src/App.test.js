import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TextVerse brand title', () => {
  render(<App />);
  const brandElements = screen.getAllByText(/TextVerse/i);
  expect(brandElements.length).toBeGreaterThan(0);
});
