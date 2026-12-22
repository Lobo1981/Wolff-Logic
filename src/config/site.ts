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
  facebook: 'https://www.facebook.com/WolffLogic',
  etsyShop: 'https://www.etsy.com/shop/DeWolffDesigns',
  contactEmail: 'contactwolfflogic@gmail.com', // shown on /about/ and /privacy/
};

// The person behind the articles: byline on every guide, /about/ and Person schema.
// Leave `name` empty and the byline/schema fall back to "Wolff Logic" (Organization).
export const AUTHOR = {
  name: '', // kept empty on purpose (decision 2026-12-02): bylines stay "Wolff Logic"
  role: 'Founder of Wolff Logic, expat living in the Netherlands',
  bio: 'Turns Dutch government rules into plain English with real numbers, for the @wolff.logic community on Instagram.',
  image: '', // optional, e.g. '/author.jpg' in /public
  sameAs: [SITE.instagram, SITE.youtube, SITE.facebook], // add LinkedIn here if you want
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

// Etsy products (DeWolffDesigns, 32 listings, checked 1 Dec 2026). Key → listing.
// Use the key in an article's `products:` frontmatter. `group` decides where it shows on /nl/tools/.
export type ProductGroup = 'money' | 'housing' | 'health' | 'family' | 'moving';
export const PRODUCT_GROUPS: Record<ProductGroup, string> = {
  money: 'Money & Tax', housing: 'Housing', health: 'Health insurance', family: 'Family, Education & Pensions', moving: 'Moving & Settling In',
};
export const PRODUCTS: Record<string, { title: string; url: string; price?: string; blurb: string; group?: ProductGroup }> = {
  'tax-return-guide': { group: 'money', title: 'Dutch Tax Return Guide for Expats',
    url: 'https://www.etsy.com/listing/4596030411/dutch-tax-return-guide-expats',
    price: '€4.95',
    blurb: 'Plain-English guide to the aangifte inkomstenbelasting: how it works, how to file it, and when to ask for help. 3 PDFs.' },
  'salary-negotiation-calculator': { group: 'money', title: 'Dutch Salary Negotiation Calculator',
    url: 'https://www.etsy.com/listing/4600001175/dutch-salary-negotiation-calculator-net',
    price: '€4.95',
    blurb: 'Enter the quoted gross and see your real net monthly pay: 2026 brackets, 30% ruling toggle, both tax credits, and a 3-offer comparison.' },
  'thirty-ruling-guide': { group: 'money', title: '27% Ruling Guide Netherlands',
    url: 'https://www.etsy.com/listing/4595971220/30-percent-ruling-guide-netherlands',
    price: '€4.95',
    blurb: 'How the 30% ruling works, whether you plausibly qualify, and how the application runs. 3 PDFs.' },
  'thirty-ruling-end-of-term': { group: 'money', title: '30% Ruling End-of-Term Planner',
    url: 'https://www.etsy.com/listing/4600776773/30-ruling-end-of-term-planner-net-income',
    price: '€4.95',
    blurb: 'The 30% ruling doesn\'t fade out, it stops. Your exact monthly and yearly net-pay drop, the buffer you need, and the monthly saving that builds it.' },
  'box3-calculator': { group: 'money', title: 'Box 3 Savings Tax Calculator',
    url: 'https://www.etsy.com/listing/4629319400/box-3-savings-tax-calculator-netherlands',
    price: '€4.95',
    blurb: 'Deemed vs actual return side by side: see whether the counter-proof lets you pay Box 3 tax on what you actually earned. 2026 & 2027.' },
  'zzp-tax-break-calculator': { group: 'money', title: 'ZZP Tax Break Calculator 2026',
    url: 'https://www.etsy.com/listing/4629325182/zzp-tax-break-calculator-netherlands',
    price: '€4.95',
    blurb: 'What zelfstandigenaftrek, startersaftrek and the MKB-winstvrijstelling are actually worth for your profit and hours, with the 1,225-hour rule.' },
  'toeslagen-planner': { group: 'money', title: 'Dutch Toeslagen Calculator 2027',
    url: 'https://www.etsy.com/listing/4599282204/',
    price: '€4.95',
    blurb: 'Checks whether you qualify for zorgtoeslag, huurtoeslag, kindgebonden budget and kinderopvangtoeslag, with rough monthly estimates (for huurtoeslag an indication band only). Kinderbijslag from the SVB is not included.' },
  'toeslagen-guide': { group: 'money', title: 'Dutch Allowances Guide (Toeslagen Explained)',
    url: 'https://www.etsy.com/listing/4595786677/dutch-allowances-guide-toeslagen',
    price: '€4.95',
    blurb: 'Healthcare, rent and child allowances many expats never claim, explained step by step. In English, Spanish and Dutch.' },
  'bank-account-comparison': { group: 'money', title: 'Dutch Bank Account Comparison',
    url: 'https://www.etsy.com/listing/4600776939/dutch-bank-account-comparison-yearly',
    price: '€4.95',
    blurb: 'Yearly cost of ING, ABN AMRO, Rabobank, SNS/ASN, bunq and Revolut/Wise, plus a feature scorecard where you set the weights.' },
  'kosten-koper-calculator': { group: 'housing', title: 'Kosten Koper Calculator Netherlands 2026',
    url: 'https://www.etsy.com/listing/4600000805/kosten-koper-calculator-netherlands-true',
    price: '€4.95',
    blurb: 'Full 2026 kosten koper maths: transfer tax by buyer profile (2% / 0% starters / 8% investors), NHG, notary, valuation, advice and buying agent, and the cash you need yourself.' },
  'renting-guide': { group: 'housing', title: 'Renting in the Netherlands Guide',
    url: 'https://www.etsy.com/listing/4595949392/renting-in-the-netherlands-guide-dutch',
    price: '€4.95',
    blurb: 'Viewings, contracts and tenant rights in plain English: 35-check viewing list, 12 contract red flags, deposits and where to get free help.' },
  'rental-comparison': { group: 'housing', title: 'Netherlands Rental Comparison Spreadsheet',
    url: 'https://www.etsy.com/listing/4598530385/netherlands-rental-comparison',
    price: '€4.95',
    blurb: 'Compare 8 listings side by side (base rent, service costs, deposit, contract type) with the true monthly cost worked out automatically.' },
  'rent-reduction-kit': { group: 'housing', title: 'Rent Reduction Dispute Kit (Huurcommissie)',
    url: 'https://www.etsy.com/listing/4629319573/rent-reduction-dispute-kit-netherlands',
    price: '€4.95',
    blurb: '186 WWS points or fewer? Your rent has a legal maximum. Dutch letter templates, step-by-step guide, checklist and worksheet for the Huurcommissie.' },
  'eigen-risico-optimizer': { group: 'health', title: 'Eigen Risico Optimizer 2027',
    url: 'https://www.etsy.com/listing/4600025262/eigen-risico-optimizer-dutch-health',
    price: '€4.95',
    blurb: 'Prices every 2027 eigen risico level (€400–€900) against your expected care costs, so you see whether the premium discount is worth the risk.' },
  'healthcare-guide': { group: 'health', title: 'Dutch Healthcare Guide (Zorgverzekering Explained)',
    url: 'https://www.etsy.com/listing/4595947943/dutch-healthcare-guide-zorgverzekering',
    price: '€4.95',
    blurb: 'The Dutch health insurance system from zero: what eigen risico really means, how to choose a provider, and how to sign up step by step. 3 PDFs.' },
  'maternity-leave-planner': { group: 'family', title: 'Maternity & Parental Leave Planner Netherlands',
    url: 'https://www.etsy.com/listing/4629323358/maternity-parental-leave-planner',
    price: '€4.95',
    blurb: '16 weeks maternity leave, 26 weeks parental leave per parent, kraamzorg: every deadline, euro and form in one place, in order.' },
  'childcare-cost-calculator': { group: 'family', title: 'Netherlands Childcare Cost Calculator 2026',
    url: 'https://www.etsy.com/listing/4599281322/netherlands-childcare-cost-calculator',
    price: '€4.95',
    blurb: 'Official 2026 kinderopvangtoeslag rates built in: enter income, hours and provider rate and see your net monthly childcare cost.' },
  'international-school-comparison': { group: 'family', title: 'International School Comparison Netherlands',
    url: 'https://www.etsy.com/listing/4600001497/international-school-comparison',
    price: '€4.95',
    blurb: 'IB, subsidised international or Dutch public school: weighted fit score plus true first-year and 3-year cost, with 2026/27 fee ranges.' },
  'parents-gift-tax-kit': { group: 'family', title: 'Parents Gift Tax Kit Netherlands',
    url: 'https://www.etsy.com/listing/4629321064/parents-gift-tax-kit-netherlands',
    price: '€4.95',
    blurb: 'Schenken in plain English: the €6,908 yearly exemption, the one-off €33,129 gift, and a calculator for the exact tax on any gift.' },
  'pension-gap-calculator': { group: 'family', title: 'Pension Gap Calculator Netherlands',
    url: 'https://www.etsy.com/listing/4600776417/pension-gap-calculator-netherlands-aow',
    price: '€4.95',
    blurb: 'Sizes your AOW and employer pension gap in euros: per year, capital needed, and the monthly saving that closes it. Retiring at 65, 67 or 70 compared.' },
  'duo-student-finance': { group: 'family', title: 'DUO Student Finance Calculator',
    url: 'https://www.etsy.com/listing/4629317533/duo-student-finance-calculator',
    price: '€4.95',
    blurb: 'Which parts of studiefinanciering are a gift and which are a 35-year debt? Calculator with official 2026 DUO figures.' },
  'moving-checklist-bundle': { group: 'moving', title: 'Moving to the Netherlands Checklist Bundle',
    url: 'https://www.etsy.com/listing/4595488383/moving-to-netherlands-checklist-bundle',
    price: '€4.95',
    blurb: '34 steps across 4 phases, from 3+ months before your move to your first month here, plus a budget planner. English, Spanish and Dutch.' },
  'first-90-days-planner': { group: 'moving', title: 'First 90 Days Settlement Planner',
    url: 'https://www.etsy.com/listing/4598565482/first-90-days-settlement-planner-expat',
    price: '€4.95',
    blurb: 'Your first 90 days week by week: registration, bank, insurance, housing and allowances in the order that actually works.' },
  'bureaucracy-deadline-tracker': { group: 'moving', title: 'Dutch Bureaucracy Deadline Tracker',
    url: 'https://www.etsy.com/listing/4598561680/dutch-bureaucracy-deadline-tracker-expat',
    price: '€4.95',
    blurb: 'Every expat deadline (BRP, DigiD, health insurance) in one dashboard, with countdowns that turn red before you get fined.' },
  'cost-of-living-calculator': { group: 'moving', title: 'Netherlands Cost of Living Calculator',
    url: 'https://www.etsy.com/listing/4598563202/netherlands-cost-of-living-calculator',
    price: '€4.95',
    blurb: 'Real 2026 Dutch costs for 5 cities, a 30% ruling toggle, and the exact net salary you need.' },
  'moving-cost-estimator': { group: 'moving', title: 'International Moving Cost Estimator',
    url: 'https://www.etsy.com/listing/4600776565/international-moving-cost-estimator',
    price: '€4.95',
    blurb: 'Prices your whole move line by line, from shipping per m³ to setting up your home, with a three-mover quote comparison.' },
  'driving-licence-exchange': { group: 'moving', title: 'Dutch Driving Licence Exchange Tracker',
    url: 'https://www.etsy.com/listing/4599258515/dutch-driving-licence-exchange-tracker',
    price: '€4.95',
    blurb: 'Non-EU/EFTA licence? You can drive for 185 days after moving here. Route finder, personal deadline, 2027 costs and the exchangeable-country list.' },
  'document-organizer': { group: 'moving', title: 'Expat Document Organizer',
    url: 'https://www.etsy.com/listing/4598564530/expat-document-organizer-paper-trail-kit',
    price: '€4.95',
    blurb: 'Map every document you own, get expiry alerts before they turn urgent, and track apostilles and translations.' },
  'inburgering-tracker': { group: 'moving', title: 'Inburgering Exam Study Tracker',
    url: 'https://www.etsy.com/listing/4600024946/inburgering-exam-study-tracker-b1-route',
    price: '€4.95',
    blurb: 'The 3-year inburgering clock starts with your DUO letter. Tracks all 7 components, your deadline, costs and fine risk.' },
  'ov-transport-optimizer': { group: 'moving', title: 'OV Transport Cost Optimizer',
    url: 'https://www.etsy.com/listing/4600802216/ov-transport-cost-optimizer-ns',
    price: '€4.95',
    blurb: 'Train, subscription or car? Prices your commute all three ways, including the €0.23/km employer allowance.' },
  'pet-relocation-planner': { group: 'moving', title: 'Pet Relocation to the Netherlands Planner',
    url: 'https://www.etsy.com/listing/4599282214/pet-relocation-to-the-netherlands',
    price: '€4.95',
    blurb: 'Per-pet checklists with auto-computed deadlines (chip, rabies jab, titre test, health certificate) plus cost tracking.' },
  'leaving-checklist': { group: 'moving', title: 'Leaving the Netherlands Checklist Planner',
    url: 'https://www.etsy.com/listing/4599282194/leaving-the-netherlands-checklist',
    price: '€4.95',
    blurb: 'Deregistration, insurance, toeslagen and the M-form: 30 tasks with a personal countdown from your departure date.' },
  // Shop front, for articles without a specific product (not listed on /nl/tools/).
  'etsy-shop': { title: 'Dutch expat planners & checklists',
    url: 'https://www.etsy.com/shop/DeWolffDesigns',
    blurb: 'Ready-to-use calculators, planners and checklists for life in the Netherlands, from the Wolff Logic team.' },
};

// Affiliates. Leave url empty until you're approved; empty entries are hidden automatically.
export const AFFILIATES: Record<string, { title: string; url: string; blurb: string; cta: string }> = {
  'esim': {
    title: 'Mobile data from the moment you land',
    // Simbye via Awin (mid 107814). Terms: no prices or "free" claims, no paid search,
    // only Simbye-issued codes (ours: WOLFFLOGIC15, 20% group since 2026-12-04), never pitch their numbers for verification codes/sign-ups.
    url: 'https://www.awin1.com/cread.php?awinmid=107814&awinaffid=3173677&campaign=&clickref=affiliate-box&clickref2=&clickref3=&clickref4=&clickref5=&clickref6=&ued=https%3A%2F%2Fsimbye.com%2Fdiscount%2FWOLFFLOGIC15&platform=pl',
    blurb: 'A Simbye travel eSIM installs before you fly and covers data until your Dutch SIM is sorted. Reader code WOLFFLOGIC15: 15% off any eSIM.',
    cta: 'See Simbye eSIMs',
  },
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
    // Wise via Partnerize. Text and disclosures approved by Wise 2026-12-22: don't reword without asking partnerwise@wise.com.
    // SEO pages only: never use on a page that Instagram (Reel, bio, DM keyword) sends people to. No fee, rate or bank-comparison claims.
    title: 'Moving money between countries',
    url: 'https://wise.prf.hn/click/camref:1101l6zv2r',
    blurb: 'Wise lets you send money internationally and hold over 40 currencies in one account.',
    cta: 'Visit Wise',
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
  'moving-settling': {
    title: 'Moving & Settling In',
    blurb: 'BSN, DigiD, bank, health insurance, SIM and internet: what to arrange first and the deadlines that come with it.',
    icon: 'compass',
  },
} as const;
export type PillarKey = keyof typeof PILLARS;
