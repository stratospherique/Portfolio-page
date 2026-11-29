import React from 'react';
import {
  render, fireEvent, wait, screen,
} from '@testing-library/react';
import App from '../components/App';

describe('portfolio', () => {
  test('shows the name and the current role', () => {
    render(<App />);
    expect(screen.getByText('Ahmed Mahfoudh')).toBeInTheDocument();
    expect(screen.getByText('Senior Ruby on Rails Engineer & Team Lead')).toBeInTheDocument();
  });

  test('shows the three case studies', () => {
    render(<App />);
    expect(screen.getByText('Selected Engineering Case Studies')).toBeInTheDocument();
    expect(screen.getAllByText('View Architecture & Breakdown')).toHaveLength(3);
    expect(screen.getByText('Monolith-to-API Architectural Migration')).toBeInTheDocument();
    expect(screen.getByText('30% CPU Reduction via Query and Cache Engineering')).toBeInTheDocument();
    expect(screen.getByText('Idempotent Financial and Accounting Sync Pipeline')).toBeInTheDocument();
  });

  test('opens a case study and closes it with Escape', async () => {
    render(<App />);
    fireEvent.click(screen.getAllByText('View Architecture & Breakdown')[0]);
    expect(screen.getByText('The Challenge')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });

    await wait(() => expect(screen.queryByText('The Challenge')).not.toBeInTheDocument());
  });

  test('submits the contact form to Netlify Forms', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: true }));

    render(<App />);
    fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'Ada' } });
    fireEvent.change(screen.getByPlaceholderText('Last Name'), { target: { value: 'Lovelace' } });
    fireEvent.change(screen.getByPlaceholderText('Message'), { target: { value: 'Hello' } });
    fireEvent.click(screen.getByText('Get In Touch'));

    await wait(() => expect(global.fetch).toHaveBeenCalled());

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe('/');
    expect(options.body).toContain('form-name=contact');
    expect(options.body).toContain('name=Ada');
  });
});
