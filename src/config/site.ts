// ─────────────────────────────────────────────────────────────
// ONE place to edit links, IDs and monetization settings.
// Articles refer to products/affiliates by KEY, so when a URL
// changes you fix it here once and every page updates.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Wolff Logic',
  url: 'https://wolfflogic.com',
  tagline: 'Plain-English expat rules, tax calculators & legal checklists',
  instagram: 'https://www.instagram.com/wolff.logic/',
  youtube: 'https://www.youtube.com/@WolffLogic',
  etsyShop: 'https://www.etsy.com/shop/DeWolffDesigns',
  contactEmail: 'contactwolfflogic@gmail.com', // shown on /about/ and /privacy/
};

// Cloudflare Web Analytics: paste the token from Cloudflare → Analytics → Web Analytics.
// Cookie-free, so no consent banner is needed for it.
export const ANALYTICS = {
  cloudflareToken: '',
};

// Email capture (MailerLite or Brevo). Paste the form's POST action URL.
// Leave empty and the signup box is hidden.
export const NEWSLETTER = {
  provider: 'mailerlite' as 'mailerlite' | 'brevo',
  formAction: '',
  emailField: 'fields[email]', // MailerLite: 'fields[email]'  · Brevo: 'EMAIL'
  pitch: 'One email when Dutch rules change — new rates, deadlines and allowance amounts. No spam.',
};

// Etsy products. Key → listing. Use the key in an article's `products:` frontmatter.
export const PRODUCTS: Record<string, { title: string; url: string; price?: string; blurb: string }> = {
  'toeslagen-planner': {
    title: 'Dutch Toeslagen Calculator 2026',
    url: 'https://www.etsy.com/listing/4599282204/dutch-toeslagen-calculator-2026',
    blurb: 'Spreadsheet that estimates zorgtoeslag, huurtoeslag and kinderopvangtoeslag for your household, with a repayment-risk check.',
  },
  'kosten-koper-calculator': {
    title: 'Kosten Koper Calculator Netherlands 2026',
    url: 'https://www.etsy.com/listing/4600000805/kosten-koper-calculator-netherlands-true',
    blurb: 'Every buying cost line by line, multi-scenario comparison and the step-by-step checklist from bid to notary.',
  },
  'tax-return-guide': {
    title: 'Dutch Tax Return Guide for Expats',
    url: 'https://www.etsy.com/listing/4596030411/dutch-tax-return-guide-expats',
    blurb: 'Step-by-step walkthrough of the Dutch income tax return in plain English: brackets, credits and deductions.',
  },
  'thirty-ruling-guide': {
    title: '30% Ruling Guide Netherlands',
    url: 'https://www.etsy.com/listing/4595971220/30-percent-ruling-guide-netherlands',
    blurb: 'The 30% (27% from 2027) ruling explained: who qualifies, the salary norms, the transitional rules and how to apply.',
  },
  'maternity-leave-planner': {
    title: 'Maternity & Parental Leave Planner Netherlands',
    url: 'https://www.etsy.com/listing/4629323358/maternity-parental-leave-planner',
    blurb: 'Week-by-week timeline planner plus pay guide: 16 weeks maternity at 100%, partner leave, and 26 weeks parental leave per parent.',
  },
  'parents-gift-tax-kit': {
    title: 'Parents Gift Tax Kit Netherlands',
    url: 'https://www.etsy.com/listing/4629321064/parents-gift-tax-kit-netherlands',
    blurb: 'Schenken in plain English: the €6,908 yearly exemption, the one-off €33,129 gift, and a calculator for the tax on any gift.',
  },
  'pension-gap-calculator': {
    title: 'Pension Gap Calculator Netherlands — AOW & Employer Pension Planner',
    url: 'https://www.etsy.com/listing/4600776417/pension-gap-calculator-netherlands-aow',
    blurb: 'Sizes your pension gap in euros: AOW accrual at 2% a year, the capital you need at retirement, and the monthly saving that closes it.',
  },
  'etsy-shop': {
    title: 'Dutch expat planners & checklists',
    url: 'https://www.etsy.com/shop/DeWolffDesigns',
    blurb: 'Ready-to-use calculators, planners and checklists for life in the Netherlands, from the Wolff Logic team.',
  },
};
// ⚠️ Check that the descriptions above match what those listings actually sell.

// Affiliates. Leave url empty until you're approved; empty entries are hidden automatically.
export const AFFILIATES: Record<string, { title: string; url: string; blurb: string; cta: string }> = {
  'health-insurance': {
    title: 'Compare Dutch health insurance',
    url: '', // Independer / Zorgwijzer via Daisycon or TradeTracker
    blurb: 'Switch before 31 December; the new policy starts 1 January.',
    cta: 'Compare policies',
  },
  'mortgage-advice': {
    title: 'Talk to an expat mortgage adviser',
    url: '',
    blurb: 'English-speaking advisers who handle 30%-ruling incomes and temporary contracts.',
    cta: 'Get advice',
  },
  'wise': {
    title: 'Move money into euros cheaply',
    url: '',
    blurb: 'Send your deposit from abroad at the mid-market rate.',
    cta: 'Open Wise',
  },
  'bank': {
    title: 'Open a Dutch bank account in English',
    url: '', // bunq / Revolut
    blurb: 'Needed for salary, toeslagen and your mortgage. Opens online with a BSN.',
    cta: 'Open account',
  },
};

// Country hubs. Flip `live` to true when /es/ launches.
export const COUNTRIES = [
  { code: 'nl', name: 'Netherlands', flag: '🇳🇱', live: true, lang: 'en-NL' },
  { code: 'es', name: 'Spain', flag: '🇪🇸', live: false, lang: 'en-ES' },
] as const;

export const PILLARS = {
  'money-tax': {
    title: 'Money & Tax',
    blurb: 'Toeslagen, Box 3, zelfstandigenaftrek, the 30% ruling and minimum wage.',
    icon: 'money',
  },
  'buying-renting': {
    title: 'Buying & Renting',
    blurb: 'Kosten koper, overdrachtsbelasting, huurtoeslag and the Huurcommissie.',
    icon: 'home',
  },
  'family-pensions': {
    title: 'Family & Pensions',
    blurb: 'Kinderopvang, kinderbijslag, alimentatie and the AOW.',
    icon: 'family',
  },
} as const;
export type PillarKey = keyof typeof PILLARS;
