// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders sedimentchain title', () => {
    render(<App />);
    const titleElement = screen.getByText(/sedimentchain/i);
    expect(titleElement).toBeInTheDocument();
});
