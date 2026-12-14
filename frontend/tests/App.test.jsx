import { render, screen } from '@testing-library/react';
import App from '../src/App.jsx';
import { useGetHealthQuery } from '../src/features/health/healthApi.js';

jest.mock('../src/features/health/healthApi.js', () => ({ useGetHealthQuery: jest.fn() }));

it('shows the API status', () => {
  useGetHealthQuery.mockReturnValue({ data: { status: 'ok', database: 'up' } });

  render(<App />);

  expect(screen.getByRole('alert')).toHaveTextContent('API ok, database up');
});

it('shows an error when the API is unavailable', () => {
  useGetHealthQuery.mockReturnValue({ isError: true });

  render(<App />);

  expect(screen.getByRole('alert')).toHaveTextContent('unavailable');
});
