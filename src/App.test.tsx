import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('CarePlus+ Healthcare Doctor Discovery & Booking Platform', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders header, hero search, and doctor listings', () => {
    render(<App />);

    // Brand check
    expect(screen.getAllByText(/CarePlus/i).length).toBeGreaterThan(0);

    // Emergency hotline check
    expect(screen.getAllByText(/1-800-555-0199/i).length).toBeGreaterThan(0);

    // Search bar check
    const searchInput = screen.getByPlaceholderText(/Search by Doctor name, Specialty/i);
    expect(searchInput).toBeDefined();

    // Doctor cards rendered
    expect(screen.getByText('Dr. Sarah Jenkins, MD')).toBeDefined();
    expect(screen.getByText('Dr. Aravind Nair, MD')).toBeDefined();
    expect(screen.getByText('Dr. Elena Rostova')).toBeDefined();
  });

  it('filters doctors by search term', () => {
    render(<App />);

    const searchInput = screen.getByPlaceholderText(/Search by Doctor name, Specialty/i);
    fireEvent.change(searchInput, { target: { value: 'Jenkins' } });

    // Should only match Dr. Sarah Jenkins
    expect(screen.getByText('Dr. Sarah Jenkins, MD')).toBeDefined();
    expect(screen.queryByText('Dr. Aravind Nair, MD')).toBeNull();
  });

  it('opens doctor detail modal showing timing, hospital serving, reviews and fees', () => {
    render(<App />);

    // Click on Dr. Sarah Jenkins "Profile & Reviews" button
    const profileButtons = screen.getAllByRole('button', { name: /Profile & Reviews/i });
    fireEvent.click(profileButtons[0]);

    // Check modal displays detailed hospital info
    expect(screen.getByText(/Hospitals & Clinics Where Doctor is Serving/i)).toBeDefined();
    expect(screen.getByText(/Weekly OPD Timings & Consultation Hours/i)).toBeDefined();
    expect(screen.getByText(/Consultation Fees & Follow-up Policy/i)).toBeDefined();
    expect(screen.getAllByText(/Patient Reviews/i).length).toBeGreaterThan(0);
  });

  it('opens booking modal and generates an allotment token pass', () => {
    render(<App />);

    // Click "Book Slot Allotment" on first doctor card
    const bookButtons = screen.getAllByRole('button', { name: /Book Slot Allotment/i });
    fireEvent.click(bookButtons[0]);

    // Booking modal opens
    expect(screen.getByText(/Hospital Slot Allotment/i)).toBeDefined();

    // Fill patient details
    const nameInput = screen.getByPlaceholderText(/e\.g\. Michael Scott/i);
    fireEvent.change(nameInput, { target: { value: 'Jane Doe' } });

    // Select an available slot: find button containing "AM" or "PM" that is not disabled
    const slotButtons = screen.getAllByRole('button').filter(
      (b) => !b.hasAttribute('disabled') && (b.textContent?.includes('AM') || b.textContent?.includes('PM'))
    );
    expect(slotButtons.length).toBeGreaterThan(0);
    fireEvent.click(slotButtons[0]);

    // Submit booking form
    const submitBtn = screen.getByRole('button', { name: /Confirm & Generate Digital Allotment Token/i });
    fireEvent.click(submitBtn);

    // Should open the Allotment Pass modal
    expect(screen.getByText(/Appointment Confirmed & Token Allotted/i)).toBeDefined();
    expect(screen.getByText(/Hospital OPD Allotment Token/i)).toBeDefined();
    expect(screen.getByText(/Jane Doe/i)).toBeDefined();
  });

  it('opens Symptom Guide and filters by health condition', () => {
    render(<App />);

    // Open Symptom Guide
    const guideBtns = screen.getAllByRole('button', { name: /Symptom Guide/i });
    fireEvent.click(guideBtns[0]);

    expect(screen.getByText(/Health Problem & Symptom Guide/i)).toBeDefined();

    // Click on "Skin, Hair & Allergies"
    const skinGroup = screen.getByText(/Skin, Hair & Allergies/i);
    fireEvent.click(skinGroup);

    // Doctor list should now show dermatologist
    expect(screen.getByText('Dr. Elena Rostova')).toBeDefined();
    expect(screen.queryByText('Dr. Sarah Jenkins, MD')).toBeNull();
  });

  it('opens My Appointments modal and displays the initial booking', () => {
    render(<App />);

    const myAptButtons = screen.getAllByRole('button', { name: /My Appointments/i });
    fireEvent.click(myAptButtons[0]);

    expect(screen.getByText(/My Booked Appointments/i)).toBeDefined();
    expect(screen.getByText(/Alex Morgan/i)).toBeDefined();
    expect(screen.getByText(/CP-CAR-408/i)).toBeDefined();
  });

  it('opens Hospital Directory modal with hospital details and facilities', () => {
    render(<App />);

    const hospitalBtns = screen.getAllByRole('button', { name: /Hospitals & Clinics/i });
    fireEvent.click(hospitalBtns[0]);

    expect(screen.getByText(/Partner Hospital & Clinic Network/i)).toBeDefined();
    expect(screen.getAllByText(/Metro City Super Speciality Hospital/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/St. Jude Memorial Health Centre/i).length).toBeGreaterThan(0);
  });
});
