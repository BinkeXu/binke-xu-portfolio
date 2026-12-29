/**
 * App Component Test Suite
 *
 * Verifies the Monograph editorial single-page portfolio, Aotearoa Teal
 * Light/Dark theme toggle, career & project content, collapsible academic
 * archive, accessible portal modal focus management, and 1-click copy actions.
 */

import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

describe('Binke Xu Portfolio Test Suite', () => {
  beforeEach(() => {
    window.location.hash = '';
    localStorage.clear();
    jest.clearAllMocks();
    Object.assign(navigator, {
      clipboard: {
        writeText: jest.fn().mockImplementation(() => Promise.resolve())
      }
    });
  });

  test('renders Monograph layout with Aotearoa Teal Light default and excludes hidden sections/controls', () => {
    render(<App />);

    // Default theme is Aotearoa Teal Light
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    // No multi-layout or multi-palette dropdowns in production
    expect(screen.queryByRole('button', { name: /select page layout/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /select colour theme/i })).not.toBeInTheDocument();

    // Removed personal background section must never appear
    expect(screen.queryByText(/background & approach/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/new plymouth/i)).not.toBeInTheDocument();

    // Monograph masthead and all five chapters
    expect(screen.getByRole('heading', { level: 1, name: /binke xu/i })).toBeInTheDocument();
    expect(screen.getByText('CHAPTER I')).toBeInTheDocument();
    expect(screen.getByText('CHAPTER II')).toBeInTheDocument();
    expect(screen.getByText('CHAPTER III')).toBeInTheDocument();
    expect(screen.getByText('CHAPTER IV')).toBeInTheDocument();
    expect(screen.getByText('CHAPTER V')).toBeInTheDocument();
  });

  test('toggles cleanly between Light and Dark mode and persists preference', () => {
    render(<App />);

    const themeBtn = screen.getByRole('button', { name: /toggle dark and light theme/i });
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('portfolio-theme')).toBe('dark');

    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
  });

  test('displays MSD internship, verified project proof pills, publications, skills, and NZ phone format', () => {
    render(<App />);

    // Experience & credentials
    expect(screen.getAllByText(/ministry of social development \(msd\)/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/access community health/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/permanent resident/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Snowflake').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Dimensional Modelling').length).toBeGreaterThan(0);
    expect(screen.getByText(/azure fundamentals \(az-900\)/i)).toBeInTheDocument();
    expect(screen.getByText(/azure ai fundamentals \(ai-900\)/i)).toBeInTheDocument();

    // Flagship & verified metric proof pills
    expect(screen.getByText(/new zealand labour market & income intelligence dashboard/i)).toBeInTheDocument();
    expect(screen.getByText('7.4× Faster SQLite')).toBeInTheDocument();
    expect(screen.getByText('540k+ Records')).toBeInTheDocument();

    // Peer-reviewed IEEE publications
    expect(screen.getAllByRole('link', { name: /ieee xplore ↗/i })).toHaveLength(2);

    // NZ international phone format
    expect(screen.getByText('+64 22 154 6027')).toBeInTheDocument();
  });

  test('expands collapsible Earlier University Projects drawer and manages accessible ProjectModal focus', () => {
    render(<App />);

    // Academic archive starts collapsed
    expect(screen.queryByText('COVID-19 Analytics Dashboard')).not.toBeInTheDocument();
    const archiveToggle = screen.getByRole('button', { name: /earlier university projects \(4\)/i });
    expect(archiveToggle).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(archiveToggle);
    expect(archiveToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('COVID-19 Analytics Dashboard')).toBeInTheDocument();

    // Open Flagship case study modal -> close button receives focus -> closes on click
    const exploreBtn = screen.getByRole('button', {
      name: /explore case study for new zealand labour market/i
    });
    fireEvent.click(exploreBtn);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    const closeBtn = screen.getByRole('button', { name: /close project details modal/i });
    expect(closeBtn).toHaveFocus();
    fireEvent.click(closeBtn);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Reopen and close via Escape key
    fireEvent.click(exploreBtn);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('supports 1-click Copy Email/Phone, Navbar section state, and Footer Back-to-Top', () => {
    render(<App />);

    const contactSection = document.getElementById('section-contact');
    fireEvent.click(within(contactSection).getByRole('button', { name: /copy email address/i }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('Binkexu@gmail.com');
    expect(within(contactSection).getByText('Copied! ✓')).toBeInTheDocument();

    fireEvent.click(within(contactSection).getByRole('button', { name: /copy phone number/i }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('+64 22 154 6027');

    // Navbar aria-current updates on section click
    const skillsNavBtn = screen.getByRole('button', { name: /navigate to skills section/i });
    fireEvent.click(skillsNavBtn);
    expect(skillsNavBtn).toHaveAttribute('aria-current', 'page');

    // Footer & Back to Top
    expect(screen.getByText(/built with react 19/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /scroll back to top of page/i }));
    expect(window.scrollTo).toHaveBeenCalled();
  });
});
