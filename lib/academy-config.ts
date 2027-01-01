export const ACADEMY_PRICING = {
  totalPrice: 95000,
  installments: [
    { label: "At enrollment", amount: 50000 },
    { label: "Week 4", amount: 45000 },
  ],
  currency: "₦",
  // Optional early-bird promo — currently OFF. Set enabled: true and update deadline to activate.
  earlyBird: {
    enabled: false,
    price: 85000,
    deadline: "",
  },
}

export const ACADEMY_WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/BWOseG8UqurKaBJRZUQatU?s=em&p=a&mlu=4&amv=2'

// Group 2: Dedicated AI Video Generation Course WhatsApp Group
export const ACADEMY_AI_VIDEO_GROUP_URL = 'https://chat.whatsapp.com/FFVOemey5Ff4Uq50rMYWdT?s=sh&p=a&iam=2'

// Selar checkout link — update with the exact product checkout URL from selar.co
export const ACADEMY_SELAR_URL = 'https://selar.co'

// Direct Course Consultant WhatsApp line with pre-filled message
export const ACADEMY_CONSULTANT_WHATSAPP_URL =
  'https://wa.me/marvel_develops?text=Hi%20Marvellous%2C%20I%20have%20a%20few%20questions%20about%20the%20Marvel%20Develops%20Academy%20before%20enrolling.'

export function formatNaira(amount: number): string {
  return `${ACADEMY_PRICING.currency}${amount.toLocaleString('en-NG')}`
}

