import { FALLBACK_HIGHLIGHTS, FALLBACK_MENU, FALLBACK_PACKAGES } from '../data/fallbackData';

const fetchWithFallback = async (url, fallback) => {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch {
    return fallback;
  }
};

export const fetchPackages = () => fetchWithFallback('/api/packages', FALLBACK_PACKAGES);
export const fetchMenu = () => fetchWithFallback('/api/menu', FALLBACK_MENU);
export const fetchHighlights = () => fetchWithFallback('/api/highlights', FALLBACK_HIGHLIGHTS);

export const postBooking = async (booking) => {
  try {
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
};
