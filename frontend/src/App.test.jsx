import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App.jsx';

describe('App', () => {
  it('renders the platform name and introduction', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /event booking platform/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/discover events and book your tickets/i),
    ).toBeInTheDocument();
  });
});
