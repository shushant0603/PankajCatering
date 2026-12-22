export const WHATSAPP_PHONE = '917352279080';

export const SETUP_ADDONS = [
  {
    id: 'setup-royal-buffet',
    label: 'Royal Buffet Setup',
    description: 'Brass chafing dishes, warm drapery & buffet decor',
    pricePerPlate: 60,
  },
  {
    id: 'setup-live-chaat',
    label: 'Live Chaat Counter',
    description: 'Dedicated kiosk & uniformed chaat halwais',
    pricePerPlate: 45,
  },
  {
    id: 'setup-full-staff',
    label: 'Full Serving Staff / Waiters',
    description: 'Trained hospitality team & event supervisor',
    pricePerPlate: 70,
  },
  {
    id: 'setup-drop-off',
    label: 'Only Food Drop-off',
    description: 'Hot insulated delivery without on-site setup',
    pricePerPlate: 0,
    exclusive: true,
  },
];

export const EVENT_TYPES = [
  'Wedding Reception',
  'Sangeet / Mehendi',
  'Birthday Party',
  'House Party',
  'Corporate Event',
  'Anniversary Dinner',
];

export const formatINR = (amount) => {
  const num = Math.round(Number(amount) || 0);
  return `₹${num.toLocaleString('en-IN')}`;
};

export const formatDisplayDate = (isoDate) => {
  if (!isoDate) return 'To be decided';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const calculateEstimate = (selectedItems, setupAddonIds, guests) => {
  const dishTotal = selectedItems.reduce((sum, item) => sum + (Number(item.pricePerPlate) || 0), 0);
  const addonTotal = SETUP_ADDONS.filter((a) => setupAddonIds.includes(a.id)).reduce(
    (sum, a) => sum + a.pricePerPlate,
    0
  );
  const pricePerPlate = dishTotal > 0 ? dishTotal + addonTotal : 0;
  const totalEstimate = pricePerPlate * (Number(guests) || 0);
  return { dishTotal, addonTotal, pricePerPlate, totalEstimate };
};

export const buildWhatsAppMessage = ({
  eventType,
  eventDate,
  mealSlot,
  venue,
  guests,
  dietLabel,
  selectedItems,
  setupAddons,
  pricePerPlate,
  totalEstimate,
  notes,
}) => {
  const addonLabels = SETUP_ADDONS.filter((a) => setupAddons.includes(a.id)).map((a) => a.label);
  const dishLines = selectedItems.map((item, idx) => `${idx + 1}. ${item.name} (${item.isVeg ? 'Veg' : 'Non-Veg'})`);

  return [
    '*Namaste Pankaj Catering!*',
    'I would like to request a custom catering quote:',
    '',
    `*Event:* ${eventType}`,
    `*Date:* ${formatDisplayDate(eventDate)} (${mealSlot})`,
    venue ? `*Venue/Area:* ${venue}` : null,
    `*Estimated Guests:* ${guests >= 1000 ? '1000+' : guests}`,
    `*Preference:* ${dietLabel}`,
    '',
    `*Setup & Service:* ${addonLabels.length ? addonLabels.join(', ') : 'Standard'}`,
    '',
    `*Selected Menu (${selectedItems.length} items):*`,
    ...(dishLines.length ? dishLines : ['• Open to chef recommendations']),
    notes ? `\n*Notes:* ${notes}` : null,
    '',
    `*Estimated Cost:* ${formatINR(pricePerPlate)} / plate`,
    `*Total Estimate:* ${formatINR(totalEstimate)}`,
    '_(Final quote subject to customization & consultation.)_',
  ]
    .filter((line) => line !== null)
    .join('\n');
};

export const buildWhatsAppUrl = (booking) => {
  const message = buildWhatsAppMessage(booking);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
};
