export const cafeInfo = {
  phone: '+9779860982186',
  phoneDisplay: '+977 986 098 2186',
  whatsappNumber: '9779860982186',
  address:
    'C7VH+XX8, Araniko Marg, Biratnagar, Koshi Province 56613',
  shortAddress: 'Araniko Marg, Biratnagar, Koshi Province',
  openingHours: '10:00 AM–10:00 PM',
  mapsUrl:
    'https://www.google.com/maps/place/THE+LOVE+POINT+CAFE/@26.4449803,87.2799086,17z',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=26.4449803%2C87.2799086',
  socialProfiles: [
    { name: 'Facebook', url: null },
    { name: 'Instagram', url: null },
    { name: 'TikTok', url: null },
  ],
}

export function createWhatsAppUrl(message) {
  return `https://wa.me/${cafeInfo.whatsappNumber}?text=${encodeURIComponent(message)}`
}
