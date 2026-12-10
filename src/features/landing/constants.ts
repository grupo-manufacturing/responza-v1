/** Official Google Play listing for the production app. */
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=in.responza.app'

export const NAV_LINKS = [
  { href: '/#features', label: 'Features' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/#faqs', label: 'FAQs' },
  { href: '/blog', label: 'Blog' },
] as const

export type LandingPlatform = 'whatsapp' | 'instagram' | 'indiamart' | 'gmail' | 'tally' | 'shopify' | 'tiktok'

export const LIVE_CHANNELS = [
  { platform: 'whatsapp', label: 'WhatsApp Business', logo: '/whatsapp.webp', kind: 'Customer chats' },
  { platform: 'instagram', label: 'Instagram DMs', logo: '/instagram.webp', kind: 'Direct messages' },
  { platform: 'gmail', label: 'Gmail', logo: '/gmail.webp', kind: 'Email' },
] as const

export const ROADMAP_CHANNELS = [
  { platform: 'indiamart', label: 'IndiaMART', logo: '/indiamart.webp', kind: 'B2B enquiries' },
  { platform: 'tally', label: 'Tally', logo: '/tally.webp', kind: 'Accounting' },
  { platform: 'shopify', label: 'Shopify', logo: '/shopify.webp', kind: 'Online store' },
] as const

export type ShowcaseTone = 'mint' | 'violet' | 'amber' | 'sky'

export const SHOWCASE_GLOW: Record<ShowcaseTone, string> = {
  mint: 'rgb(52 224 161 / 0.34)',
  violet: 'rgb(164 147 255 / 0.4)',
  amber: 'rgb(255 184 107 / 0.34)',
  sky: 'rgb(98 200 255 / 0.34)',
}

export const LANDING_FEATURES = [
  {
    id: 'inbox',
    eyebrow: 'One inbox',
    title: 'All your customer chats, finally in one place.',
    description:
      'WhatsApp Business, Instagram DMs and Gmail sit side by side. Filter by channel, see unread counts and delivery status in real time, and send text, photos, videos and documents without switching apps.',
    points: ['Filter by channel', 'Live unread & delivery status', 'Photos, videos & documents'],
    screen: '/mockups/app-inbox.webp',
    alt: 'Responza inbox showing WhatsApp, Instagram and Gmail conversations together',
    tone: 'mint' as ShowcaseTone,
  },
  {
    id: 'gmail',
    eyebrow: 'Gmail',
    title: 'Business email, in the same inbox.',
    description:
      'Connect Gmail to read your business emails, reply, send new emails and share attachments from the same inbox. AI features don’t apply to email.',
    points: ['Read and reply to email', 'Send new emails', 'Share attachments', 'No AI on email'],
    screen: '/mockups/app-integrations.webp',
    alt: 'Responza integrations screen with Gmail ready to connect alongside WhatsApp and Instagram',
    tone: 'sky' as ShowcaseTone,
  },
  {
    id: 'replies',
    eyebrow: 'AI draft replies',
    title: 'Reply in seconds, in your own voice.',
    description:
      'On WhatsApp and Instagram, Responza reads the conversation and your business details, then drafts the reply right in the composer. Edit it or send it as it is. Nothing goes out until you tap send. AI drafts are not available for Gmail.',
    points: ['Drafts from the live conversation', 'Sounds like your brand', 'You approve every message'],
    screen: '/mockups/app-draft.webp',
    alt: 'An AI drafted reply waiting in the Responza chat composer',
    tone: 'violet' as ShowcaseTone,
  },
  {
    id: 'translation',
    eyebrow: 'Translation',
    title: 'Understand every customer, whatever they write in.',
    description:
      'On WhatsApp and Instagram chats, translate any incoming message with one tap and reply with confidence. No copy-pasting into other apps, no guessing what a message means. Translation is not available for Gmail.',
    points: ['One-tap message translation', 'Works inside the chat', 'Reply in the same thread'],
    screen: '/mockups/app-translate.webp',
    alt: 'A customer message translated into Hindi inside a Responza chat',
    tone: 'amber' as ShowcaseTone,
  },
  {
    id: 'summaries',
    eyebrow: 'Summaries',
    title: 'Catch up on a long chat in a glance.',
    description:
      'On WhatsApp and Instagram, get an instant summary of any conversation: what the customer wants, what you quoted and what is still open. Perfect before a reply, or between meetings. Summaries are not available for Gmail.',
    points: ['What the customer wants', 'What you already said', 'What is still open'],
    screen: '/mockups/app-summary.webp',
    alt: 'A Responza conversation summary sheet over a customer chat',
    tone: 'sky' as ShowcaseTone,
  },
  {
    id: 'assistant',
    eyebrow: 'AI assistant',
    title: 'Ask your inbox anything.',
    description:
      'For WhatsApp and Instagram, find out which chats need a reply and who to follow up with, or get help with captions, follow-ups and quick business answers. The assistant does not use Gmail data.',
    points: ['Which chats need a reply?', 'Who should I follow up with?', 'Captions & follow-ups'],
    screen: '/mockups/app-ai.webp',
    alt: 'The Responza AI assistant home screen with suggested questions',
    tone: 'violet' as ShowcaseTone,
  },
] as const

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Install the app',
    description: 'Get Responza on Google Play and create your account in a minute.',
  },
  {
    step: '02',
    title: 'Connect your channels',
    description:
      'Link your WhatsApp Business number, Instagram account and Gmail. No developer setup needed.',
  },
  {
    step: '03',
    title: 'Reply with AI',
    description:
      'Add your business details once. On WhatsApp and Instagram, Responza drafts, translates and summarises, and you stay in control. AI features don’t apply to email.',
  },
] as const

export const TRUST_POINTS = [
  {
    id: 'control',
    title: 'You stay in control',
    description: 'AI only drafts. Every reply waits for your approval, so nothing is ever sent automatically.',
  },
  {
    id: 'voice',
    title: 'Your brand voice',
    description: 'Add your business details once and drafts follow your tone, products and policies.',
  },
  {
    id: 'meta',
    title: 'Official Meta integration',
    description:
      'Responza is a Meta Tech Provider with Advanced Access, so WhatsApp and Instagram connect the approved way.',
  },
  {
    id: 'secure',
    title: 'Secure by design',
    description:
      'Channel credentials stay on our servers and data is encrypted in transit. Your conversations are never sold.',
  },
  {
    id: 'notifications',
    title: 'Instant notifications',
    description: 'Push alerts the moment a customer messages, so the first reply is never the slow one.',
  },
  {
    id: 'delete',
    title: 'Delete anytime',
    description: 'Remove your account and data from the app or on request. No lock-in.',
  },
] as const

/** Launch offer deadline shown in the promo banner countdown. */
export const PRICING_OFFER_ENDS_AT = '2026-12-19T23:59:59+05:30'

export const PRICING_PLANS = [
  {
    key: 'monthly',
    label: 'Monthly',
    amountInr: 499,
    originalAmountInr: 999,
    conversationLimit: 1_000,
    interval: 'monthly' as const,
    highlight: false,
    description: 'Flexible month-to-month for businesses getting started with chat-first selling.',
    badge: null,
  },
  {
    key: 'annual',
    label: 'Annual',
    amountInr: 4_999,
    originalAmountInr: 9_999,
    conversationLimit: 30_000,
    interval: 'yearly' as const,
    highlight: true,
    description: 'Best value. A full year of Responza with 2.5× the conversations of twelve monthly plans.',
    badge: 'Best value',
  },
] as const

export const PLAN_FEATURES = [
  'WhatsApp, Instagram & Gmail in one inbox',
  'AI draft replies you approve (WhatsApp & Instagram)',
  'Translation & conversation summaries (chats)',
  'AI business assistant (chats)',
  'Instant push notifications',
] as const

export const LANDING_FAQS = [
  {
    q: 'What is Responza AI?',
    a: 'Responza is a mobile app that brings WhatsApp Business, Instagram and Gmail into one inbox. On WhatsApp and Instagram you get AI draft replies, instant translation and conversation summaries. AI features are not available for Gmail.',
  },
  {
    q: 'Is the app available yet?',
    a: 'Yes. Responza is live on Google Play, so you can install and use it today.',
  },
  {
    q: 'How do I get the app?',
    a: 'Open the Google Play link on your Android phone and tap to install. If you are not on Android yet, email contact@responza.in and we will let you know when more platforms are ready.',
  },
  {
    q: 'How do AI draft replies work?',
    a: 'When a customer messages you on WhatsApp or Instagram, Responza drafts a reply in the composer from the conversation and your business details. You review, edit and send it yourself. Nothing goes out automatically.',
  },
  {
    q: 'Can I still reply from WhatsApp or Instagram directly?',
    a: 'Yes. Messages you send from WhatsApp or Instagram directly will sync into Responza, so your conversation history stays complete.',
  },
  {
    q: 'Is my data private and secure?',
    a: 'Your conversations are stored securely and scoped to your business. Channel credentials stay on our servers, data is encrypted in transit and we never sell your data. You can delete your account at any time.',
  },
  {
    q: 'How much does Responza cost?',
    a: 'Plans are ₹499 a month for 1,000 conversations or ₹4,999 a year for 30,000 conversations. Both include every feature and GST, are billed through Google Play, and new accounts get a free trial.',
  },
  {
    q: 'Will Responza work with IndiaMART or Tally?',
    a: 'WhatsApp Business, Instagram and Gmail are supported today. IndiaMART, Tally and Shopify are on our roadmap.',
  },
  {
    q: 'Is Responza connected to Meta?',
    a: 'Responza is a Meta Tech Provider with Advanced Access, which is how it connects to WhatsApp Business and Instagram. It is an independent product and is not endorsed or sponsored by Meta, WhatsApp or Instagram.',
  },
] as const
